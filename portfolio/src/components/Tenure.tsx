import type { Copy } from "../content";

export function TenureBody({ t }: { t: Copy }) {
  return (
    <>
      <div>
        <div className="tenure-sticky">
          <div>
            <span className="status past">{t.tenureStatus}</span>
            <h3 className="display company">{t.tenureCompany}</h3>
            <p className="role">
              {t.tenureRole}
              <br />
              {t.tenurePlace}
            </p>
          </div>
          <div className="beats">
            {t.tenureBeats.map((b) => (
              <article className="beat" key={b.n}>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
