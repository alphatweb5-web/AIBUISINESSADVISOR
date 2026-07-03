import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import './App.css'

const LOADING_MESSAGES = [
  'Understanding your business...',
  'Identifying target customers...',
  'Analyzing market opportunities...',
  'Creating marketing strategy...',
  'Building budget allocation...',
  'Preparing your personalized business report...',
]

const INITIAL_FORM_STATE = {
  businessType: '',
  location: '',
  investment: '',
  challenges: '',
  description: '',
}

function buildDummyReport(formData) {
  return {
    businessName: formData.businessType || 'Your Business',
    businessOverview: `${formData.businessType || 'Your business'} operating in ${
      formData.location || 'your area'
    } is well positioned to grow with a focused, consistent strategy. This report outlines a practical path forward based on the details you provided.`,
    targetCustomers: [
      'Local customers actively searching for this type of business',
      'Budget-conscious first-time buyers looking for trusted providers',
      'Repeat customers who value consistency and quality',
    ],
    marketingStrategy: [
      'Build a simple, professional online presence (website or social profile)',
      'Encourage reviews and referrals from early customers',
      'Run small, targeted local promotions to build initial traction',
    ],
    challenges: formData.challenges
      ? [formData.challenges]
      : [
          'Standing out in a competitive local market',
          'Maintaining steady customer flow',
          'Managing costs within a limited budget',
        ],
    recommendedSolutions: [
      'Focus on one or two marketing channels instead of spreading efforts thin',
      'Track what is working monthly and reinvest in it',
      'Prioritize customer experience to drive word-of-mouth growth',
    ],
    budgetAllocation: [
      { category: 'Marketing & Outreach', percentage: 40, notes: 'Online presence and promotions' },
      { category: 'Operations', percentage: 30, notes: 'Day-to-day running costs' },
      { category: 'Tools & Software', percentage: 15, notes: 'Systems to save time' },
      { category: 'Contingency', percentage: 15, notes: 'Unexpected expenses' },
    ],
    actionPlan: [
      { day: 'Days 1-10', focus: 'Foundation', tasks: ['Set up online presence', 'Define target offer'] },
      { day: 'Days 11-20', focus: 'Outreach', tasks: ['Launch local promotion', 'Start collecting reviews'] },
      { day: 'Days 21-30', focus: 'Growth', tasks: ['Review early results', 'Reinvest in what worked'] },
    ],
  }
}

function App() {
  const [step, setStep] = useState('home')
  const [formData, setFormData] = useState(INITIAL_FORM_STATE)
  const [report, setReport] = useState(null)
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0)

  useEffect(() => {
    if (step !== 'loading') return

    setLoadingMessageIndex(0)
    const interval = setInterval(() => {
      setLoadingMessageIndex((prev) =>
        prev < LOADING_MESSAGES.length - 1 ? prev + 1 : prev
      )
    }, 450)

    const timeout = setTimeout(() => {
      setReport(buildDummyReport(formData))
      setStep('report')
    }, 2500)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  function handleChange(field) {
    return (event) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!formData.businessType.trim() || !formData.location.trim()) return
    setStep('loading')
  }

  function handlePrint() {
    window.print()
  }

  function handleDownloadPDF() {
    // TODO: implement real PDF generation/export
  }

  function handleReset() {
    setFormData(INITIAL_FORM_STATE)
    setReport(null)
    setStep('home')
  }

  return (
    <div className="app">
      <Navbar />

      {step === 'home' && (
        <main className="home">
          <section className="home__intro">
            <h1 className="intro__heading">AI Business Advisor</h1>
            <p className="intro__subtitle">
              Get a personalized business strategy powered by AI.
            </p>
            <p className="intro__description">
              Describe your business, location and budget. Our AI analyzes
              your business and creates a practical strategy including
              target customers, marketing recommendations, budget
              allocation and a 30-day action plan.
            </p>
            <ul className="intro__features">
              <li>Identify target customers</li>
              <li>Personalized marketing strategy</li>
              <li>Budget-friendly action plan</li>
            </ul>
            <p className="intro__cta">
              Complete the form to receive your personalized business
              strategy.
            </p>
          </section>

          <section className="home__form">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form__field">
                <label htmlFor="businessType">Business or Profession *</label>
                <input
                  id="businessType"
                  type="text"
                  value={formData.businessType}
                  onChange={handleChange('businessType')}
                  required
                />
              </div>

              <div className="form__field">
                <label htmlFor="location">Location *</label>
                <input
                  id="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange('location')}
                  required
                />
              </div>

              <div className="form__field">
                <label htmlFor="investment">Investment Budget</label>
                <input
                  id="investment"
                  type="text"
                  value={formData.investment}
                  onChange={handleChange('investment')}
                />
              </div>

              <div className="form__field">
                <label htmlFor="challenges">Current Challenges</label>
                <input
                  id="challenges"
                  type="text"
                  value={formData.challenges}
                  onChange={handleChange('challenges')}
                />
              </div>

              <div className="form__field">
                <label htmlFor="description">Business Description</label>
                <textarea
                  id="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange('description')}
                />
              </div>

              <button className="form__submit" type="submit">
                Generate Strategy
              </button>

              <p className="form__helper">
                ✨ Your AI-generated business strategy will be ready in
                seconds.
              </p>
            </form>
          </section>
        </main>
      )}

      {step === 'loading' && (
        <main className="loading">
          <div className="loading__spinner" />
          <p className="loading__message">
            {LOADING_MESSAGES[loadingMessageIndex]}
          </p>
        </main>
      )}

      {step === 'report' && report && (
        <main className="report">
          <header className="report__header">
            <h1>Business Strategy Report</h1>
            <p className="report__generated-for">
              Generated for: <strong>{report.businessName}</strong>
            </p>
          </header>

          <section className="report__section">
            <h2>Business Overview</h2>
            <p>{report.businessOverview}</p>
          </section>

          <section className="report__section">
            <h2>Target Customers</h2>
            <ul>
              {report.targetCustomers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="report__section">
            <h2>Marketing Strategy</h2>
            <ul>
              {report.marketingStrategy.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="report__section">
            <h2>Challenges</h2>
            <ul>
              {report.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="report__section">
            <h2>Recommended Solutions</h2>
            <ul>
              {report.recommendedSolutions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="report__section">
            <h2>Budget Allocation</h2>
            <table className="report__budget-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Percentage</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {report.budgetAllocation.map((item) => (
                  <tr key={item.category}>
                    <td>{item.category}</td>
                    <td>{item.percentage}%</td>
                    <td>{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="report__section">
            <h2>30-Day Action Plan</h2>
            {report.actionPlan.map((phase) => (
              <div className="report__plan-phase" key={phase.day}>
                <h3>
                  {phase.day}: {phase.focus}
                </h3>
                <ul>
                  {phase.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <footer className="report__actions">
            <button type="button" onClick={handlePrint}>
              Print Report
            </button>
            <button type="button" onClick={handleDownloadPDF}>
              Download PDF
            </button>
            <button type="button" onClick={handleReset}>
              Generate Another Strategy
            </button>
          </footer>
        </main>
      )}
    </div>
  )
}

export default App