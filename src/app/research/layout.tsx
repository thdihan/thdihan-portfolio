/* Light unless the visitor chose dark before. Runs first, so that the page
   never flashes in the wrong colours. */
const restoreMode = `try{if(localStorage.getItem("research-mode")==="dark")document.documentElement.dataset.mode="dark"}catch{}`;

export default function ResearchLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            <script dangerouslySetInnerHTML={{ __html: restoreMode }} />
            <div className="paper">{children}</div>
        </>
    );
}
