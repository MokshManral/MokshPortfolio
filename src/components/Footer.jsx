import { FiArrowUp } from "react-icons/fi";
import { scrollToTarget } from "../scroll";

const Footer = () => (
  <footer>
    <div className="shell footer-inner">
      <span>© {new Date().getFullYear()} Moksh Manral · Crafted with too much tea</span>
      <button
        type="button"
        className="to-top"
        onClick={() => scrollToTarget(0)}
      >
        Back to top <FiArrowUp size={14} />
      </button>
    </div>
  </footer>
);

export default Footer;
