import IconCircle from "@/icons/IconCircle";
import { SpinnerProps } from "./interface";
const Spinner: React.FC<SpinnerProps> = ({ className }) => {
  return (
    <div>
      <IconCircle className={`animate-custom-spin w-6 h-6  ${className}`} />
    </div>
  );
};

export default Spinner;
