// 木鱼音效播放器
// 使用实际的muyu.wav文件播放木鱼声音

// 创建音频对象
const muyuAudio = new Audio('/sounds/muyu.wav');

// 预加载音频
muyuAudio.load();

// 播放木鱼声音的函数
function playMuyuSound() {
  // 重置音频时间到开始位置，以便可以连续播放
  muyuAudio.currentTime = 0;
  
  // 播放音频
  muyuAudio.play().catch(error => {
    console.error("音频播放失败:", error);
    
    // 如果音频播放失败，回退到Web Audio API模拟
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 设置木鱼音效参数
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  });
}

// 导出到全局作用域
window.playMuyuSound = playMuyuSound;