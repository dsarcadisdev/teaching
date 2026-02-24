import { UI_CLASSES } from "../assets/style/theme";

export default function LoginSignup() {
  return (
    <div className="flex items-center gap-4">
      <span className="text-gray-700">|</span>
      <button className={`${UI_CLASSES.interactiveItem} ${UI_CLASSES.colors}`}>
        Log in
      </button>

      {/* Il tasto Sign Up solitamente ha un contrasto maggiore */}
      <button className="px-6 py-2 bg-white text-black font-bold rounded-md hover:bg-gray-200 transition-all duration-300 cursor-pointer">
        Sign Up
      </button>
    </div>
  );
}