import { Button } from "@/components/ui/button";


interface menuButtonProps {
    label: string;
    onClick: () => void;
}

const MenuButton = ({label, onClick}: menuButtonProps) => {

    return (
        <Button
            onClick={onClick}
            className="text-2xl font-bold cursor-pointer hover:text-indigo-600 transition-colors">
                {label}
            </Button>
    )

}

export default MenuButton