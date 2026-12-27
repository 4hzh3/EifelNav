Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Diagnostics;
public static class MapRead {
 [StructLayout(LayoutKind.Sequential)] struct Rect { public int x,y,r,b; }
 [StructLayout(LayoutKind.Sequential)] struct Pt { public int x,y; }
 [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h,out int pid);
 [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr h,out Rect r);
 [DllImport("user32.dll")] static extern bool ClientToScreen(IntPtr h,ref Pt p);
 [DllImport("user32.dll")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr context);
 public static int[] Capture(){
  var h=GetForegroundWindow();int id;
  GetWindowThreadProcessId(h,out id);
  if(id<=0)return null;
  using(var p=Process.GetProcessById(id)){
   if(!p.ProcessName.Equals("AssettoCorsaEVO",StringComparison.OrdinalIgnoreCase))return null;
  }
  var prev=SetThreadDpiAwarenessContext(new IntPtr(-4));
  try{
   Rect r;Pt o=new Pt();
   if(!GetClientRect(h,out r)||!ClientToScreen(h,ref o)||r.r<600||r.b<380||r.r>9000||r.b>5000)return null;
   using(var bmp=new Bitmap(r.r,r.b,PixelFormat.Format32bppRgb)){
    using(var g=Graphics.FromImage(bmp))g.CopyFromScreen(o.x,o.y,0,0,bmp.Size);
    if(GetForegroundWindow()!=h)return null;
    return Scan(bmp);
   }
  }finally{SetThreadDpiAwarenessContext(prev);}
 }
 public static int[] Scan(Bitmap bmp){
  int w=bmp.Width,h=bmp.Height;
  var data=bmp.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadOnly,PixelFormat.Format32bppRgb);
  var bytes=new byte[data.Stride*h];
  try{Marshal.Copy(data.Scan0,bytes,0,bytes.Length);}finally{bmp.UnlockBits(data);}
  var mask=new byte[w*h];int gold=0;
  for(int j=0;j<w*h;j++){
   int i=j*4,r=bytes[i+2],g=bytes[i+1],b=bytes[i];
   if(r>160&&g<100&&b<105&&r>2*g&&r>2*b)mask[j]=1;
   else if(r>205&&b>200&&g>200)mask[j]=2;
   else if(r>211&&g>166&&g<244&&b<153&&r-g>10&&r-g<73){mask[j]=3;gold++;}
  }
  if(gold<w)return null;
  int best=0,bx=0,by=0;var stack=new int[4096];int[] step={-1,1,-w,w};
  for(int y=h/10;y<h*93/100;y++)for(int x=20;x<w*93/100;x++){
   int start=y*w+x;
   if(mask[start]!=1)continue;
   int count=1,sx=0,sy=0,x0=x,x1=x,y0=y,y1=y;
   stack[0]=start;mask[start]=0;
   for(int k=0;k<count&&count<4090;k++){
    int j=stack[k],u=j%w,v=j/w;
    sx+=u;sy+=v;x0=Math.Min(x0,u);x1=Math.Max(x1,u);y0=Math.Min(y0,v);y1=Math.Max(y1,v);
    foreach(int d in step)if(j+d>=0&&j+d<w*h&&mask[j+d]==1){stack[count++]=j+d;mask[j+d]=0;}
   }
   int size=Math.Max(x1-x0,y1-y0)+1;
   if(size<7||size>76||count<20||count>size*size*.72||count<size*size*.12)continue;
   int pad=Math.Max(4,size/3),white=0;
   for(int yy=Math.Max(0,y0-pad);yy<=Math.Min(h-1,y1+pad);yy++)
    for(int xx=Math.Max(0,x0-pad);xx<=Math.Min(w-1,x1+pad);xx++)
     if(mask[yy*w+xx]==2)white++;
   if(white>count*.33&&white>best&&white<count*3.2){best=white;bx=sx/count;by=sy/count;}
  }
  if(best==0)return null;
  var result=new List<int>{w,h,bx,by};
  int skip=Math.Max(1,gold/4500),n=0;
  for(int y=h/14;y<h*94/100;y++)for(int x=0;x<w;x++){
   if(mask[y*w+x]!=3)continue;
   int count=0,pad=Math.Max(6,h/75);
   for(int a=-pad;a<=pad;a+=3)for(int b=-pad;b<=pad;b+=3)
    if(x+a>=0&&x+a<w&&mask[(y+b)*w+x+a]==3)count++;
   if(count>0.27*Math.Pow(1+2*pad/3,2))continue;
   if(n++%skip==0){result.Add(x-bx);result.Add(y-by);}
  }
  return result.ToArray();
 }
}
'@
