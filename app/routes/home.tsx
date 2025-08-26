import { useState, useEffect } from "react";

export function meta() {
  return [
    { title: "赛博上香 - Cyber Incense" },
    { name: "description", content: "在线敲木鱼，积攒功德" },
  ];
}

export default function Home() {
const [isPlaying, setIsPlaying] = useState(false);
const [isPortrait, setIsPortrait] = useState(false);
const [backgroundMusic, setBackgroundMusic] = useState<HTMLAudioElement | null>(null);
const [isMusicPlaying, setIsMusicPlaying] = useState(false);
const [videoLoaded, setVideoLoaded] = useState(false);

  // 检测屏幕方向
  useEffect(() => {
    const checkOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };
    
    // 初始检查
    checkOrientation();
    
    // 监听窗口大小变化
    window.addEventListener('resize', checkOrientation);
    
    return () => {
      window.removeEventListener('resize', checkOrientation);
    };
  }, []);

  // 加载音频模拟脚本
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/sounds/muyu-sound.js';
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // 初始化背景音乐
  useEffect(() => {
    // 创建背景音乐音频对象
    const audio = new Audio('/sounds/background-music.mp3'); // 假设您的背景音乐文件名为 background-music.mp3
    audio.loop = true; // 设置循环播放
    audio.volume = 0.3; // 设置音量（0.0 到 1.0）
    
    setBackgroundMusic(audio);
    
    // 不自动播放，等待用户点击
    
    return () => {
      // 组件卸载时暂停音乐
      audio.pause();
    };
  }, []);

  // 控制背景音乐播放/暂停
  const toggleBackgroundMusic = () => {
    if (backgroundMusic) {
      if (isMusicPlaying) {
        backgroundMusic.pause();
      } else {
        backgroundMusic.play().catch(error => {
          console.error("播放背景音乐失败:", error);
        });
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  // 自动点击木鱼
  useEffect(() => {
    const interval = setInterval(() => {
      handleIncense();
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleIncense = () => {
    // 播放音效
    try {
      if ((window as any).playMuyuSound) {
        (window as any).playMuyuSound();
      } else {
        // 备用音效：使用Web Audio API
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const audioContext = new AudioContext();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.type = 'triangle';
          oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.2);
        }
      }
    } catch (error) {
      console.error("音效播放失败:", error);
    }
    
    // 添加按钮动画效果
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 200);
  };


  return (
   <div style={{
     fontFamily: "system-ui, sans-serif",
     lineHeight: "1.6",
     textAlign: "center",
     padding: "20px",
     minHeight: "100vh",
     backgroundColor: "transparent",
     color: "#fff",
     position: "relative",
     overflow: "hidden"
   }}>
     {/* 背景视频 */}
     <video
       key={isPortrait ? "mobile" : "desktop"}
       autoPlay
       loop
       muted
       playsInline
       preload="auto"
       style={{
         position: "fixed",
         top: 0,
         left: 0,
         width: "100%",
         height: "100%",
         zIndex: -1,
         objectFit: "cover"
       }}
       onLoadedData={() => {
         console.log("视频已加载");
         setVideoLoaded(true);
       }}
       onError={(e) => {
         console.error("视频加载错误:", e);
       }}
       onCanPlay={() => {
         console.log("视频可以播放");
       }}
     >
       <source src={isPortrait ? "/videos/background-mobile.mp4" : "/videos/background.mp4"} type="video/mp4" />
       您的浏览器不支持视频标签。
     </video>
     
     {/* 视频加载状态显示 */}
     {false && (
       <div style={{
         position: "fixed",
         top: "50%",
         left: "50%",
         transform: "translate(-50%, -50%)",
         color: "white",
         fontSize: "1.2rem",
         zIndex: 1,
         backgroundColor: "rgba(0, 0, 0, 0.5)",
         padding: "10px 20px",
         borderRadius: "5px"
       }}>
         视频加载中...
       </div>
     )}
      {/* 背景音乐控制按钮 */}
      <button
        onClick={toggleBackgroundMusic}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          backdropFilter: "blur(5px)",
          color: "#fff",
          fontSize: "1.2rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          outline: "none"
        }}
        title={isMusicPlaying ? "关闭背景音乐" : "开启背景音乐"}
      >
        {isMusicPlaying ? "🔊" : "🔇"}
      </button>

      {/* 木鱼按钮 - 移动到右下角 */}
      <div style={{
        position: "absolute",
        bottom: "30px",
        right: "30px",
        zIndex: 10
      }}>
        <button
          onClick={handleIncense}
          style={{
            width: isPortrait ? "120px" : "150px",
            height: isPortrait ? "120px" : "150px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            background: "transparent",
            boxShadow: "none",
            position: "relative",
            overflow: "hidden",
            transform: isPlaying ? "scale(0.95)" : "scale(1)",
            transition: "all 0.2s ease",
            outline: "none"
          }}
          onMouseEnter={(e) => {
            if (!isPlaying) {
              e.currentTarget.style.transform = "scale(1.05)";
            }
          }}
          onMouseLeave={(e) => {
            if (!isPlaying) {
              e.currentTarget.style.transform = "scale(1)";
            }
          }}
        >
          {/* 木鱼图片 */}
          <img
            src="/images/muyu.png"
            alt="木鱼"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              filter: isPlaying ? "brightness(1.2)" : "brightness(1)",
              transition: "filter 0.2s ease"
            }}
          />
          
          {/* 敲击效果 */}
          {isPlaying && (
            <div style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "120%",
              height: "120%",
              borderRadius: "50%",
              border: "3px solid rgba(255, 255, 255, 0.7)",
              animation: "ripple 0.6s linear"
            }}></div>
          )}
        </button>
        
      </div>
      
      {/* 添加动画样式 */}
      <style>{`
        @keyframes ripple {
          0% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0;
          }
        }
        
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
          }
          20% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          80% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}
