import { Menu, X } from "lucide-react";
import React, { useState } from "react";

  const linkData = [
    {
      name: "Home",
      filePath: "/index.html",
      id: "nav-home",
    },
    {
      name: "Products",
      filePath: "/products.html",
      id: "nav-products",
    },
    {
      name: "Blog",
      filePath: "/blog/",
      id: "nav-blog",
    },
    {
      name: "Pricing",
      filePath: "/pricing.html",
      id: "nav-pricing",
    },
    {
      name: "Support",
      filePath: "/help/support.html",
      id: "nav-support",
    },
  ];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = linkData.map(route => <li key={route.id}  className="text-xl text-slate-600 hover:bg-gray-100 hover:text-purple-700"><a className="px-3" href={route.filePath}>{route.name}</a></li>)

  return (
    <nav className="flex text-2xl items-center justify-between">
      <span onClick={()=>{setOpen(!open)}} className="flex items-center gap-5 ml-3 cursor-pointer">
        { open? <X className="md:hidden"></X>: <Menu className="md:hidden"></Menu>}
        <ul className={`md:hidden bg-slate-200 rounded-md px-5 space-y-1 py-2 absolute duration-1000 ${open? 'left-8 top-8' : 'left-8 -top-50'} `}>
          { links}
        </ul>
        <h1 className="md:block hidden text-purple-600 font-bold">
          Logo
        </h1>
        
      
      </span>
      <ul className="md:flex hidden gap-3">
      {
        links
      }
    </ul>
    <button className="btn text-white hover:bg-purple-300 hover:text-purple-600 bg-purple-600 cursor-pointer">Login</button>
    </nav>
  );
};

export default Navbar;
