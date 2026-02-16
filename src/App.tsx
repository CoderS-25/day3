import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type FuelMode = 'petrol' | 'diesel' | 'custom'
type RoundMode = 'nearest1' | 'nearest5' | 'nearest10'

type TripInputs = {
  distance: string
  mileage: string
  fuelPrice: string
  people: string
}

type TripResult = {
  fuelRequired: number
  totalCost: number
  perPerson: number
  roundedPerPerson: number
  payerCount: number
}

const defaultInputs: TripInputs = {
  distance: '120',
  mileage: '40',
  fuelPrice: '105',
  people: '3',
}

const roundValue = (value: number, mode: RoundMode) => {
  if (mode === 'nearest5') return Math.round(value / 5) * 5
  if (mode === 'nearest10') return Math.round(value / 10) * 10
  return Math.round(value)
}

function App() {
  const [inputs, setInputs] = useState<TripInputs>(defaultInputs)
  const [fuelMode, setFuelMode] = useState<FuelMode>('petrol')
  const [includeOwner, setIncludeOwner] = useState(true)
  const [roundMode, setRoundMode] = useState<RoundMode>('nearest1')
  const [result, setResult] = useState<TripResult | null>(null)
  const [copied, setCopied] = useState(false)

  const values = useMemo(
    () => ({
      distance: Number(inputs.distance),
      mileage: Number(inputs.mileage),
      fuelPrice: Number(inputs.fuelPrice),
      people: Number(inputs.people),
    }),
    [inputs],
  )

  const errors = useMemo(() => {
    const next: Partial<Record<keyof TripInputs, string>> = {}
    if (!inputs.distance || values.distance <= 0) next.distance = 'Enter valid distance'
    if (!inputs.mileage || values.mileage <= 0) next.mileage = 'Enter valid mileage'
    if (!inputs.fuelPrice || values.fuelPrice <= 0) next.fuelPrice = 'Enter valid fuel price'
    if (!inputs.people || values.people < 1) next.people = 'People must be 1+'
    if (!includeOwner && values.people <= 1) next.people = 'Need 2+ people if owner excluded'
    return next
  }, [inputs, values, includeOwner])

  const valid = Object.keys(errors).length === 0

  const handleFuelMode = (mode: FuelMode) => {
    setFuelMode(mode)
    setCopied(false)
    if (mode === 'petrol') setInputs((prev) => ({ ...prev, fuelPrice: '105' }))
    if (mode === 'diesel') setInputs((prev) => ({ ...prev, fuelPrice: '95' }))
  }

  const calculate = () => {
    const fuelRequired = values.distance / values.mileage
    const totalCost = fuelRequired * values.fuelPrice
    const payerCount = includeOwner ? values.people : values.people - 1
    const perPerson = totalCost / payerCount
    const roundedPerPerson = roundValue(perPerson, roundMode)

    setResult({ fuelRequired, totalCost, perPerson, roundedPerPerson, payerCount })
    setCopied(false)
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!valid) return
    calculate()
  }

  const resetAll = () => {
    setInputs(defaultInputs)
    setFuelMode('petrol')
    setIncludeOwner(true)
    setRoundMode('nearest1')
    setResult(null)
    setCopied(false)
  }

  const summary = result
    ? `TRIP COST SPLIT\n---------------\nTotal Cost: ₹${result.totalCost.toFixed(0)}\nDistance: ${values.distance} km\nMileage: ${values.mileage} km/l\nFuel: ₹${values.fuelPrice}/l\nPeople in vehicle: ${values.people}\n\nSPLIT:\nEach person pays: ₹${result.roundedPerPerson}\n(${result.payerCount} people splitting ${includeOwner ? '(owner included)' : '(owner excluded)'})`
    : ''

  const copySummary = async () => {
    if (!summary) return
    await navigator.clipboard.writeText(summary)
    setCopied(true)
  }

  return (
    <main className="page">
      <header className="brand">₹ SPLITTER</header>

      <section className="layout">
        <aside className="left-panel">
          <h1>TRIP FUEL SPLIT CALCULATOR</h1>
          <p className="accent">SPLIT FUEL FAIRLY</p>

          <div className="steps">
            <h2>HOW IT WORKS</h2>
            <div className="step"><span>01</span><div><strong>ENTER TRIP DETAILS</strong><p>DISTANCE, MILEAGE, PRICE & PEOPLE</p></div></div>
            <div className="step"><span>02</span><div><strong>SET RULES</strong><p>INCLUDE VEHICLE OWNER OR SPLIT EQUALLY</p></div></div>
            <div className="step"><span>03</span><div><strong>SHARE COST</strong><p>COPY THE SUMMARY TO YOUR GROUP CHAT</p></div></div>
          </div>
        </aside>

        <section className="calc-card">
          <form onSubmit={onSubmit} noValidate>
            <p className="section-title">TRIP DETAILS</p>
            <div className="grid two">
              <label>
                <span>DISTANCE (KM)</span>
                <input type="number" min="0" step="0.1" value={inputs.distance} onChange={(e) => setInputs((p) => ({ ...p, distance: e.target.value }))} />
                {errors.distance ? <small>{errors.distance}</small> : null}
              </label>
              <label>
                <span>MILEAGE (KM/L)</span>
                <input type="number" min="0" step="0.1" value={inputs.mileage} onChange={(e) => setInputs((p) => ({ ...p, mileage: e.target.value }))} />
                {errors.mileage ? <small>{errors.mileage}</small> : null}
              </label>
            </div>

            <div className="grid two">
              <div>
                <span className="label">FUEL PRICE</span>
                <div className="fuel-tabs">
                  <button type="button" className={fuelMode === 'petrol' ? 'active' : ''} onClick={() => handleFuelMode('petrol')}>PETROL</button>
                  <button type="button" className={fuelMode === 'diesel' ? 'active' : ''} onClick={() => handleFuelMode('diesel')}>DIESEL</button>
                  <button type="button" className={fuelMode === 'custom' ? 'active' : ''} onClick={() => handleFuelMode('custom')}>CUSTOM</button>
                </div>
                {fuelMode === 'custom' ? (
                  <label>
                    <input type="number" min="0" step="0.1" value={inputs.fuelPrice} onChange={(e) => setInputs((p) => ({ ...p, fuelPrice: e.target.value }))} placeholder="Custom price" />
                    {errors.fuelPrice ? <small>{errors.fuelPrice}</small> : null}
                  </label>
                ) : (
                  <p className="fuel-note">₹{inputs.fuelPrice}/L</p>
                )}
              </div>

              <label>
                <span>PEOPLE IN VEHICLE</span>
                <input type="number" min="1" step="1" value={inputs.people} onChange={(e) => setInputs((p) => ({ ...p, people: e.target.value }))} />
                {errors.people ? <small>{errors.people}</small> : null}
              </label>
            </div>

            <p className="section-title">CONFIGURATION</p>
            <div className="config-row">
              <label className="check">
                <input type="checkbox" checked={includeOwner} onChange={(e) => setIncludeOwner(e.target.checked)} />
                <span>INCLUDE OWNER</span>
              </label>

              <label className="rounding">
                <span className="sr-only">Rounding</span>
                <select value={roundMode} onChange={(e) => setRoundMode(e.target.value as RoundMode)}>
                  <option value="nearest1">Round to ₹ 1</option>
                  <option value="nearest5">Round to ₹ 5</option>
                  <option value="nearest10">Round to ₹ 10</option>
                </select>
              </label>
            </div>

            <button className="cta" type="submit" disabled={!valid}>CALCULATE SPLIT</button>
            <button className="reset" type="button" onClick={resetAll}>RESET</button>
          </form>

          {result ? (
            <section className="result">
              <div className="result-top">
                <div><p>TOTAL FUEL COST</p><h3>₹{result.totalCost.toFixed(0)}</h3></div>
                <div className="right"><p>EACH PERSON PAYS</p><h4>₹{result.roundedPerPerson}</h4></div>
              </div>

              <pre>{`Distance: ${values.distance} km      Mileage: ${values.mileage} km/l\nFuel: ₹${values.fuelPrice}/L         People: ${values.people}\n\n${result.payerCount} people splitting ${includeOwner ? '(owner included)' : '(owner excluded)'}`}</pre>

              <button className="copy" type="button" onClick={copySummary}>{copied ? 'COPIED' : 'COPY SUMMARY'}</button>
            </section>
          ) : null}
        </section>
      </section>

      <footer className="footer">
        <span>Built by Sree Harinandan</span>
        <span>GitHub  LinkedIn  Privacy</span>
      </footer>
    </main>
  )
}

export default App
