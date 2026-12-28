import "./globals.css";
import Shell from "./shell";
export const metadata={title:"LSYNC",description:"Style for every season."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
