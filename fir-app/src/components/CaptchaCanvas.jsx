import React, { useRef, useEffect } from "react";

function randText(n = 5) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < n; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}

export default function CaptchaCanvas({ text, setText, width = 140, height = 48 }) {
  const ref = useRef();

  const draw = (t) => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // background
    ctx.fillStyle = "#f2f2f2";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    // noise
    for (let i=0;i<25;i++){
      ctx.fillStyle = `rgba(0,0,0,${Math.random()*0.15})`;
      ctx.beginPath();
      ctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, Math.random()*2, 0, Math.PI*2);
      ctx.fill();
    }
    // text
    ctx.font = "24px monospace";
    ctx.fillStyle = "#222";
    const spacing = canvas.width / (t.length + 1);
    for (let i=0;i<t.length;i++){
      const x = spacing * (i+1) - 10;
      const y = 26 + (Math.random()*8 - 4);
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate((Math.random()-0.5)*0.3);
      ctx.fillText(t[i], 0, 0);
      ctx.restore();
    }
  };

  useEffect(() => {
    if (!text) setText(randText());
    draw(text);
    // eslint-disable-next-line
  }, [text]);

  return (
    <div style={{display:"flex",alignItems:"center",gap:8}}>
      <canvas ref={ref} width={width} height={height} style={{border:"1px solid #ccc"}}/>
      <div>
        <button type="button" onClick={() => setText(randText())}>Refresh</button>
      </div>
    </div>
  );
}
