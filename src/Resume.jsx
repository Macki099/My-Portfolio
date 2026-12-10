import { useEffect, useState } from "react";

/* ============ YOUR RESUME IMAGE ============
   Put the file in  public/images/  and name it  resume.png
   (resume.jpg, resume.jpeg and resume.webp also work).
   If you named it something else, change the path below,
   WITHOUT the file extension.
=============================================== */
const RESUME_BASE = "/images/resume";
const EXTENSIONS = ["png", "jpg", "jpeg", "webp"];

/* Tiny hash router: "#resume" shows the resume page, anything else shows the home page. */
export function useRoute() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const isResume = hash === "#resume";

  useEffect(() => {
    if (isResume) {
      window.scrollTo(0, 0);
      return;
    }
    // Coming back from the resume page: jump to the section that was clicked
    if (hash.length > 1) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
    }
  }, [isResume, hash]);

  return isResume;
}

export function Resume({ name = "" }) {
  const [i, setI] = useState(0);
  const [failed, setFailed] = useState(false);
  const src = RESUME_BASE + "." + EXTENSIONS[i];

  const onError = () => {
    if (i < EXTENSIONS.length - 1) setI(i + 1);
    else setFailed(true);
  };

  return (
    <section id="resume" className="resume-view">
      <div className="wrap">
        <h2>Resume</h2>

        <div className="resume-actions">
          <a className="btn" href="#top">Back to home</a>
          {!failed && (
            <>
              <a className="btn primary" href={src} download>Download</a>
              <a className="btn" href={src} target="_blank" rel="noopener noreferrer">
                Open full size
              </a>
            </>
          )}
        </div>

        {failed ? (
          <p className="resume-missing">
            I couldn’t find your resume image. Put it in public/images/ and name it
            resume.png (or .jpg, .jpeg, .webp).
          </p>
        ) : (
          <figure className="resume-paper">
            <img src={src} alt={"Resume of " + name} onError={onError} />
          </figure>
        )}
      </div>
    </section>
  );
}
