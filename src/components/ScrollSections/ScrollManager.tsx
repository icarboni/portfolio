import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { useSection } from "./SectionContext";


const ScrollManager = () => {
    const { section, setSection } = useSection();
    const data = useScroll();
    const lastScroll = useRef(0);
    const isAnimating = useRef(false);
    const deadZone = 0.02;
    const totalSections = data.pages - 1;

    useEffect(() => {
        data.fill.classList.add("top-0");
        data.fill.classList.add("absolute");
    }, [data.fill]);

    useEffect(() => {
        gsap.to(data.el,{
            duration: 1,
            scrollTop: section * data.el.clientHeight,
            onStart: () => {
                isAnimating.current = true
            },
            onComplete: () => {
                isAnimating.current = false
            }
        } )
    }, [section]);

    useFrame(() => {
        if (isAnimating.current) {
            lastScroll.current = data.offset;
            return;
        }

        const currentOffset = data.offset;
        const sectionAnchor = section / totalSections;
        const isScrollingDown = currentOffset > lastScroll.current;
        const isScrollingUp = currentOffset < lastScroll.current;

        if (isScrollingDown && section < totalSections && currentOffset > sectionAnchor + deadZone) {
            isAnimating.current = true;
            setSection(section + 1);
        }

        if (isScrollingUp && section > 0 && currentOffset < sectionAnchor - deadZone) {
            isAnimating.current = true;
            setSection(section - 1);
        }

        lastScroll.current = currentOffset;
    })
    
    return null
    }

    export default ScrollManager;