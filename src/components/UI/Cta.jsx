import { PopupButton } from "react-calendly";

export default function Cta({text}) {
  return (
    <PopupButton 
        url="https://calendly.com/lucasfalk70/30min"
        rootElement={document.getElementById("root")}
        text={text}
        className="bg-primary-container hover:bg-inverse-primary text-white px-6 py-3 cursor-pointer shadow-lg"
    />
  );
}