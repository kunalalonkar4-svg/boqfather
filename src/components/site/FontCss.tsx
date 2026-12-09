// Loads a Google Fonts stylesheet without blocking first paint: the link starts as media="print"
// (fetched at low priority, never blocks rendering) and switches to "all" once it has loaded.
export function FontCss({ id, href }: { id: string; href: string }) {
  return (
    <>
      <link id={id} rel="stylesheet" href={href} media="print" />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var l=document.getElementById(${JSON.stringify(id)});if(!l)return;function a(){l.media='all'}if(l.sheet)a();else l.addEventListener('load',a)})();`,
        }}
      />
      <noscript>
        <link rel="stylesheet" href={href} />
      </noscript>
    </>
  );
}
