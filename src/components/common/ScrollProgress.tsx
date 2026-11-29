import { useEffect } from 'react'

const ScrollProgress = () => {
    useEffect(() => {
        const handleScroll = () => {
            const scrollProgress = document.getElementById("scroll-progress");
            const totalHeight =
            document.body.scrollHeight - window.innerHeight;
          const progress = (window.scrollY / totalHeight) * 100;
            scrollProgress ? scrollProgress.style.width = `${progress}%`:'';
        };
    
        window.addEventListener("scroll", handleScroll);
    
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
        }, []);
    return (
        <div id="scroll-progress" style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "5px",
            backgroundColor: "#2851CE",
            width: "0%",
            zIndex: 9999,
            transition: "width 0.25s ease-out"
          }}
        ></div>
    )
}

export default ScrollProgress