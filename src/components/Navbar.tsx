"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
const links=[["About","/#b-about"],["Experience","/#b-experience"],["Projects","/#b-projects"],["Designs","/designs"],["Skills","/#b-skills"],["Contact","/#b-contact"]];
export default function Navbar(){const[open,setOpen]=useState(false);return <header className="site-header"><Link href="/" className="brand" aria-label="Sahil Gumber home" onClick={()=>setOpen(false)}>sahil<span>gumber.</span></Link><nav id="main-nav" aria-label="Main navigation" className={`nav-links ${open?"nav-open":""}`}>{links.map(([label,href])=><Link href={href} key={href} onClick={()=>setOpen(false)}>{label}</Link>)}</nav><div className="nav-controls"><DarkModeToggle/><button type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button></div></header>}
