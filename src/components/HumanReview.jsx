import { ListChecks, UsersRound } from 'lucide-react'

export default function HumanReview() {
  return <section id="human-review" className="human-review" aria-labelledby="human-review-heading">
    <div className="frame decision-layout">
      <h2 id="human-review-heading">Who makes the call?</h2>
      <div className="decision-list">
        <div>
          <ListChecks aria-hidden="true" size={23}/>
          <div><h3>Rail checks the code.</h3><p>A retry would bill a customer twice. The test blocks the change.</p></div>
        </div>
        <div>
          <UsersRound aria-hidden="true" size={23}/>
          <div><h3>Your team sets the rule.</h3><p>Billing moves to installments. A reviewer decides when a second charge is valid.</p></div>
        </div>
      </div>
    </div>
  </section>
}
