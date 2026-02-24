import { UI_CLASSES } from "../assets/style/theme";

export default function DropDownProduct() {
  const productList = ["Lesson1", "Lesson2", "Lesson3"];

  return (
    <div className="
      /* Contenitore con bordo e ombreggiatura */
      bg-black/95 backdrop-blur-md 
      border-2 border-gray-700 
      rounded-2xl shadow-2xl 
      p-4 overflow-hidden
    ">
      <ul className="flex items-center justify-around gap-4 h-20">
        {productList.map((item) => (
          <li 
            key={item} 
            className={`${UI_CLASSES.interactiveItem} ${UI_CLASSES.colors} w-full`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}