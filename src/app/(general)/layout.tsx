import { Navbar } from "@/components/navbar/Navbar";

const NavbarComponent = Navbar as React.ComponentType<any>;

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (

    <>
    <NavbarComponent />
    <div className="flex flex-col gap-4">
        <h1 className="text-2xl text-center font-bold">Products</h1>
        {children}
    </div>
    </>
  );
}