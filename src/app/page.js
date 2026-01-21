import Image from "next/image";
import Stepers from "./Components/Stepers/Stepers";
import { stepData } from "./Constant/StepHoverData";
import MobileStper from "./Components/Stepers/MobileStper/MobileStper";
import HoveService from "./Components/HoveService/HoveService";

export default function Home() {
  return (
    <>
      <Stepers data={stepData[0]} />
      <MobileStper data={stepData[0]} pad="20px" />

      <HoveService />
    </>
  );
}
