import { buttonVariants } from "./ui/button";
export default function DownLoadResumeBtn() {
  return <a href="/sahilresume.pdf" target="_blank" rel="noopener noreferrer"
    className={buttonVariants({ variant: "outline", size: "lg" })}>View resume (PDF)</a>;
}
