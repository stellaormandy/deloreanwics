import { redirect } from "next/navigation"

// The Time Drive game lives in public/time-drive.html as one self-contained page.
// Edit that file to change the game; the home page just sends visitors there.
export default function Home() {
  redirect("/time-drive.html")
}
