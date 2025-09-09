import Experience from "../../components/Experience";
import Homepage from "../../components/Homepage";
import Skillset from "../../components/Skillset";


export default function Home() {
  return (
    <div className="max-w-[1200px] w-full mx-auto">
      <Homepage/>
      <Experience/>
      <Skillset/>
    </div>
  );
}
