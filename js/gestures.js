window.createGestureController = function ({ video, onGesture, onMove, onStatus }) {
  let recognizer = null;
  let stream = null;
  let timer = null;
  let active = false;
  let lastGesture = '';

  async function createRecognizer(GestureRecognizer, vision, delegate) {
    return GestureRecognizer.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task',
        delegate
      },
      runningMode: 'VIDEO',
      numHands: 1
    });
  }

  function predict() {
    if (!active || !recognizer || !video || video.videoWidth === 0) {
      if (active) timer = setTimeout(predict, 120);
      return;
    }
    const results = recognizer.recognizeForVideo(video, Date.now());
    if (results.gestures.length > 0 && results.gestures[0].length > 0) {
      const gesture = results.gestures[0][0];
      if (gesture.score > 0.45 && gesture.categoryName !== lastGesture) {
        lastGesture = gesture.categoryName;
        if (lastGesture === 'Open_Palm') onGesture('scatter');
        if (lastGesture === 'Closed_Fist') onGesture('gather');
        onStatus(lastGesture === 'Open_Palm' ? '张开手掌：散开' : '握紧拳头：聚合');
      }
      if (results.landmarks.length > 0) {
        const speed = (0.5 - results.landmarks[0][0].x) * 0.06;
        onMove(Math.abs(speed) > 0.004 ? speed : 0);
      }
    } else {
      lastGesture = '';
      onMove(0);
    }
    if (active) timer = setTimeout(predict, 100);
  }

  async function start() {
    if (active) return;
    active = true;
    onStatus('加载手势模型…');
    try {
      const { GestureRecognizer, FilesetResolver } = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/+esm');
      const vision = await FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm');
      try {
        recognizer = await createRecognizer(GestureRecognizer, vision, 'GPU');
      } catch {
        recognizer = await createRecognizer(GestureRecognizer, vision, 'CPU');
      }
      if (!active) return;
      onStatus('请求摄像头权限…');
      stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
        audio: false
      });
      if (!active) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      video.srcObject = stream;
      await video.play();
      onStatus('张手散开 · 握拳聚合 · 左右移动旋转');
      predict();
    } catch (error) {
      active = false;
      onStatus('手势加载失败，请检查网络和摄像头权限');
      console.error('Gesture initialization failed:', error);
      throw error;
    }
  }

  function stop() {
    active = false;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      stream = null;
    }
    if (video) video.srcObject = null;
    if (recognizer && typeof recognizer.close === 'function') recognizer.close();
    recognizer = null;
    lastGesture = '';
    onMove(0);
  }

  return { start, stop };
};
