import './style.css';
import './mobile.css';
export const viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:[{media:'(prefers-color-scheme: dark)',color:'#10131b'},{media:'(prefers-color-scheme: light)',color:'#f4f6fa'}]};
export const metadata={title:'Nexora One',description:'Connected personal workspace',manifest:'/manifest.webmanifest',appleWebApp:{capable:true,title:'Nexora',statusBarStyle:'default'},icons:{apple:'/icon-192.png',icon:'/icon-192.png'}};
export default function Layout({children}){return <html lang="en"><body>{children}</body></html>}
