"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
const links=[{href:"/admin",label:"Tarifas",icon:"M4 6h16M4 12h16M4 18h16M8 3v6M16 9v6M10 15v6"},{href:"/admin/solicitudes",label:"Solicitudes",icon:"M4 3h16v18H4z M8 8h8M8 12h8M8 16h5"},{href:"/admin/cuenta",label:"Mi cuenta",icon:"M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2"}];
export default function AdminNav(){const pathname=usePathname();return <nav className="ac-admin-nav" aria-label="Secciones del panel">{links.map(l=><Link key={l.href} href={l.href} aria-current={pathname===l.href?"page":undefined} className={pathname===l.href?"active":""}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={l.icon}/></svg><span>{l.label}</span></Link>)}</nav>}
