interface SidebarProps{
    paginas: string;
}

function SideBar({paginas}: SidebarProps){
    return(
        <aside className="mw-60 bg-white p-2 pl-5">
            <nav className="flex flex-col gap-2 ">
                <a className="hover:bg-gray-100 px-2 py-1 rounded " href="###">
                    {paginas}
                </a>
            </nav>
        </aside>
    );
}

export default SideBar