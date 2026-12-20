export default function UseCases() {
  return <section id="use-cases" className="use-cases" aria-labelledby="use-cases-heading">
    <div className="frame">
      <h2 id="use-cases-heading">Checks for payments and privacy.</h2>
      <div className="case-pair">
        <figure className="case-example">
          <figcaption><span>Billing example</span><h3>Charge once, even on retry.</h3></figcaption>
          <div className="case-sample billing-sample">
            <dl className="receipt">
              <div><dt>Payment attempts</dt><dd>2</dd></div>
              <div><dt>Charges for this order</dt><dd>1</dd></div>
            </dl>
          </div>
        </figure>
        <figure className="case-example">
          <figcaption><span>Privacy example</span><h3>Keep email addresses out of logs.</h3></figcaption>
          <div className="case-sample privacy-sample">
            <dl className="log-excerpt">
              <div><dt>Form input</dt><dd><code>alex@example.com</code></dd></div>
              <div><dt>Log output</dt><dd><code className="redaction">[redacted]</code></dd></div>
            </dl>
          </div>
        </figure>
      </div>
    </div>
  </section>
}
