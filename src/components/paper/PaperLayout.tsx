import type { ReactNode } from "react";

/* Light unless the visitor chose dark before. Runs first, so that the page
   never flashes in the wrong colours. */
const restoreMode = `try{if(localStorage.getItem("color-mode")==="dark")document.documentElement.dataset.mode="dark"}catch{}`;

/** The look that the research profile and the blog share. */
const PaperLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
    <>
        <script dangerouslySetInnerHTML={{ __html: restoreMode }} />
        <div className="paper">{children}</div>
    </>
);

export default PaperLayout;
