import Link from "next/link";
import UsersClientComplete from "./components/UserClientComplete";

export default function HomePage() {
  return (
    <main>

      <div style={{padding:"10px"}}>
        <Link href="/" style={{marginRight:"10px"}}>Home</Link>
        <Link href="/posts">Posts</Link>
      </div>

      <UsersClientComplete />

    </main>
  );
}