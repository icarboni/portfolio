
import { Button } from "@/components/ui/button";
import MenuButton from "./MenuButton";
import { useSection } from "../ScrollSections/SectionContext";

const items = [
  {
    label: "About",
    section: 0,
  },
  {
    label: "Skills",
    section: 1,
  },
  {
    label: "Projects",
    section: 2,
  },
  {
    label: "Contact",
    section: 3,
  },
];


const Menu = () => {
  const { setSection, isMenuOpen, setIsMenuOpen } = useSection();

  return (
    <>
      <Button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="z-20 fixed top-12 right-12 p-3 bg-indigo-600 w-11 h-11 rounded-md"
      >
        <div
          className={`bg-white h-0.5 rounded-md w-full transition-all 
                        ${isMenuOpen ? "rotate-45 translate-y-0.5" : ""}
                    `}
        />
        <div
          className={`bg-white h-0.5 rounded-md w-full my-1
                        ${isMenuOpen ? "hidden" : ""}
                    `}
        />
        <div
          className={`bg-white h-0.5 rounded-md w-full transition-all 
                        ${isMenuOpen ? "-rotate-45" : ""}
                    `}
        />
      </Button>
      <div
        className={`z-10 fixed top-0 right-0 bottom-0 bg-white transition-all overflow-y-hidden flex flex-col
                    ${isMenuOpen ? "w-80" : "w-0"}
                    `}
      >
        <div className="flex flex-1 items-start justify-center flex-col gap-6 p-8">
          {items.map((item) => (
            <MenuButton
              key={item.section}
              onClick={() => {
                setSection(item.section);
              }}
              label={item.label}
            />
          ))}

        </div>
      </div>
    </>
  );
};

export default Menu;
