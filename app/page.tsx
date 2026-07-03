"use client";

import Link from "next/link";
import StaggeredMenu from '@/components/StaggeredMenu';
import GradualBlur from '@/components/GradualBlur';
import DottedEarthMap from '@/components/DottedEarthMap';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
  { label: 'Services', ariaLabel: 'View our services', link: '/services' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
];


export default function Home() {
  return (
    <div className="min-h-screen bg-[#121212] flex flex-col">
      <StaggeredMenu
        position="left"
        items={menuItems}
        displayItemNumbering={true}
        menuButtonColor="#ffffff"
        openMenuButtonColor="#000000"
        changeMenuColorOnOpen={true}
        colors={['#B497CF', '#5227FF']}
        accentColor="#5227FF"
        onMenuOpen={() => console.log('Menu opened')}
        onMenuClose={() => console.log('Menu closed')}
        isFixed={true}
      />

      <div className="flex-grow" />

      {/* DottedEarthMap Component */}
      <div
        className="w-full overflow-hidden aspect-[4/1] relative"
        style={{
          aspectRatio: '4/1',
          borderTopLeftRadius: '50% 100%',
          borderTopRightRadius: '50% 100%',
        }}
      >
        <DottedEarthMap
          dotColor="#fcfcfcff"
          backgroundColor="transparent"
          pulseIntensity={0.65}
          showConnections={true}
          showRing={true}
          dotSize={1.3}
        />
      </div>

      <GradualBlur
        target="page"
        position="bottom"
        height="6rem"
        strength={2.5}
        divCount={6}
        curve="bezier"
        exponential={true}
        opacity={1}
      />
    </div>
  );
}
