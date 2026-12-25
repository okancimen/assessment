import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CookieSettingsButton from '@/components/CookieSettingsButton'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What personal data Eduentry collects, why, which service providers receive it, and how to use your rights under UK and EU GDPR.',
  keywords: ['Eduentry privacy policy', 'children data protection', 'GDPR assessment platform', 'UK GDPR'],
  alternates: { canonical: 'https://eduentry.com/privacy', languages: { 'en-GB': 'https://eduentry.com/privacy', 'x-default': 'https://eduentry.com/privacy' } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'Privacy Policy — Eduentry',
    description: 'How Eduentry collects, uses, and protects your personal data and your child\'s assessment results. Your rights under GDPR.',
    url: 'https://eduentry.com/privacy',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy — Eduentry',
    description: 'How Eduentry protects your data and your child\'s assessment results. Your rights under UK and EU GDPR.',
  },
}

const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://eduentry.com/privacy#webpage',
  url: 'https://eduentry.com/privacy',
  name: 'Privacy Policy — Eduentry',
  description: 'How Eduentry collects, uses, and protects your personal data and your child\'s assessment results. Your rights under UK and EU GDPR.',
  inLanguage: 'en-GB',
  isPartOf: { '@type': 'WebSite', '@id': 'https://eduentry.com/#website' },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <PublicNav />

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: 25 December 2026</p>

        <div className="prose prose-gray max-w-none space-y-10">

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Who we are</h2>
            <p className="text-gray-600 leading-relaxed">
              Eduentry (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) runs eduentry.com and eduentry.ai. We offer an <strong>academic benchmarking assessment</strong> for children aged 6–17 (managed by a parent or guardian), a <strong>free internship readiness assessment</strong> for students aged 14 and above (used directly by students), and applications for a <strong>paid university fellowship</strong> run by Magenta Networks, which owns Eduentry. We can be reached at{' '}
              <a href="mailto:privacy@eduentry.com" className="text-indigo-600 hover:underline">privacy@eduentry.com</a>.
              This policy explains what personal data we collect, why, and how you can exercise your rights under the UK GDPR and EU GDPR.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Data we collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-800 mb-1">Account registration (all products)</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Email address and password (hashed — never stored in plain text)</li>
                  <li>Full name (provided at registration)</li>
                  <li>Account creation date and last login</li>
                  <li>Country and city, worked out from your IP address</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-1">Academic assessment — child profiles</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Child&rsquo;s name and date of birth (to choose questions for their age)</li>
                  <li>Assessment responses, standardised scores, and percentile rankings</li>
                  <li>Subject-level performance data</li>
                  <li>If you try a test without an account: the name and age you type in, the answers, and country and city worked out from the IP address</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-1">Internship readiness assessment — student data</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Full name, date of birth and email address</li>
                  <li>School name and year group</li>
                  <li>Track choices (Technology, Business, Data Analytics, or Digital Marketing)</li>
                  <li>Personal statement and CV file, if you choose to add them</li>
                  <li>If you are under 18: your parent&rsquo;s or guardian&rsquo;s name and email address, and whether and when they agreed</li>
                  <li>For under-16s: confirmation of parental consent when the account is created</li>
                  <li>Assessment responses across four phases</li>
                  <li>Readiness tier, phase scores, and AI-generated report text</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-1">University fellowship &mdash; applicant data</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Full name, date of birth, email address, university and year of study</li>
                  <li>If you are under 18: your parent&rsquo;s or guardian&rsquo;s name and email address, and whether and when they agreed</li>
                  <li>Track choice, and a personal statement and CV if you add them</li>
                  <li>Assessment answers, scores and report</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-1">Usage data (unless you turn analytics off)</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Pages visited and session duration (via Google Analytics 4)</li>
                  <li>Heatmaps and session replays (via Microsoft Clarity)</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. How we use your data</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 leading-relaxed">
              <li>To create and manage your account and (where applicable) child profiles</li>
              <li>To deliver adaptive assessments and generate personalised reports</li>
              <li>To calculate standardised scores, percentile rankings, and readiness tiers</li>
              <li>To improve the accuracy of our assessment models</li>
              <li>To send service emails (password reset, application confirmation, test reminders, results)</li>
              <li>To review fellowship applications, and to invite top scorers in the internship test to the fellowship</li>
              <li>To analyse aggregate usage patterns and improve the platform, unless you turn analytics off</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-3">
              We do <strong>not</strong> sell your data to third parties, use it for advertising, or share individual-level data with any third party except as described in Section 5.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Children&rsquo;s data and minimum age</h2>
            <div className="space-y-3 text-gray-600">
              <p><strong className="text-gray-800">Academic assessment (ages 6–17):</strong> This product is designed for use by parents and guardians on behalf of their children. All child profiles must be created and managed by a verified parent or guardian aged 18 or over. Children do not create their own accounts for this product.</p>
              <p><strong className="text-gray-800">Internship readiness assessment (ages 14+):</strong> Students aged 14 and above may register and use this product directly. Applicants under 18 must tell a parent or guardian and give us their name and email address. We email the parent or guardian once to ask them to agree. They can agree or ask us to delete their details at any time. We do not knowingly allow anyone under 14 to register for any Eduentry product.</p>
              <p><strong className="text-gray-800">Users under 13 (COPPA):</strong> Eduentry does not knowingly collect personal data from children under 13. If we become aware that a user under 13 has registered, we will delete their account and all associated data promptly. If you believe a child under 13 has registered, please contact us at <a href="mailto:privacy@eduentry.com" className="text-indigo-600 hover:underline">privacy@eduentry.com</a>.</p>
              <p>Assessment responses and scores can be seen by the account holder, by our staff when they need them to run the service, and by anyone you share a report link with. If a student gives a parent&rsquo;s email address and that parent has an Eduentry account, the parent can see the student&rsquo;s record. We retain this data for as long as the account is active, or for 3 years after the last login — whichever comes first.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Third parties</h2>
            <div className="space-y-3 text-gray-600">
              <p><strong className="text-gray-800">Supabase</strong> — our database and authentication provider. Data is stored on EU-region servers. <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Supabase Privacy Policy</a>.</p>
              <p><strong className="text-gray-800">Anthropic Claude API</strong> — used to write assessment reports and recommendations, and to write test questions. We send the student&rsquo;s age or level, chosen track, scores, and the test questions and answers. We do not send names, email addresses, school names, personal statements or CVs. Please do not type personal details into written answers. <a href="https://www.anthropic.com/privacy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Anthropic Privacy Policy</a>.</p>
              <p><strong className="text-gray-800">Google Analytics 4</strong> — usage statistics. It runs unless you turn it off in the cookie settings. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Google Privacy Policy</a>.</p>
              <p><strong className="text-gray-800">Microsoft Clarity</strong> — heatmaps and session replays. It runs unless you turn it off in the cookie settings. <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Microsoft Privacy Statement</a>.</p>
              <p><strong className="text-gray-800">Cloudflare</strong> — delivers and protects our websites. Your requests, including your IP address, pass through its network. <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Cloudflare Privacy Policy</a>.</p>
              <p><strong className="text-gray-800">Resend</strong> — sends our emails. It receives the email address and the content of the message, which can include a name. <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Resend Privacy Policy</a>.</p>
              <p><strong className="text-gray-800">ipapi.co</strong> — receives an IP address and returns a country and city. <a href="https://ipapi.co/privacy/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">ipapi Privacy Policy</a>.</p>
              <p><strong className="text-gray-800">Magenta Networks</strong> — owns Eduentry and runs the fellowship. It sees the applications of people who apply for the fellowship, and the details and results of internship test students who may be invited to it.</p>
              <p><strong className="text-gray-800">Web hosting</strong> — our websites run on servers rented from a hosting company.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Cookies</h2>
            <div className="space-y-3 text-gray-600">
              <p><strong className="text-gray-800">Needed for the site to work:</strong> sign-in cookies, a cookie that keeps your place in a test taken without an account, and storage in your browser that remembers your cookie choice. These do not need consent.</p>
              <p><strong className="text-gray-800">Analytics:</strong> Google Analytics and Microsoft Clarity. They are on when you visit and set cookies. To turn them off, open the cookie settings below or at the bottom of our main pages and choose Reject. They are then switched off in that browser and their cookies are removed.</p>
              <p><CookieSettingsButton label="Change my cookie choice" className="text-indigo-600 hover:underline" /></p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Legal basis (UK / EU GDPR)</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li><strong>Contract performance</strong> — to provide the assessment service you signed up for</li>
              <li><strong>Legitimate interests</strong> — improving our platform, including measuring how it is used, and preventing fraud</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Your rights</h2>
            <p className="text-gray-600 leading-relaxed mb-3">Under UK and EU GDPR, you have the right to:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li><strong>Access</strong> — request a copy of your personal data</li>
              <li><strong>Rectification</strong> — correct inaccurate data</li>
              <li><strong>Erasure</strong> — request deletion of your account and all associated data</li>
              <li><strong>Portability</strong> — receive your data in a machine-readable format</li>
              <li><strong>Objection</strong> — object to processing based on legitimate interests</li>
              <li><strong>Restriction</strong> — request that we limit how we process your data</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-3">
              To exercise any of these rights, email <a href="mailto:privacy@eduentry.com" className="text-indigo-600 hover:underline">privacy@eduentry.com</a>. We will respond within 30 days. You also have the right to lodge a complaint with the{' '}
              <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">ICO (UK)</a> or your local supervisory authority.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Data retention</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Account data: retained while your account is active</li>
              <li>Assessment scores: retained for 3 years after last login</li>
              <li>Analytics data: retained for 14 months (Google Analytics default)</li>
              <li>Deleted accounts: all personal data removed within 30 days of deletion request</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Security</h2>
            <p className="text-gray-600 leading-relaxed">
              All data is transmitted over HTTPS. Passwords are hashed using bcrypt. Database access is restricted to authenticated server-side requests only. We conduct regular security reviews of our infrastructure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Changes to this policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this policy from time to time. We will notify you by email if we make material changes. The &ldquo;Last updated&rdquo; date at the top of this page always reflects the most recent version.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">12. Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              For any privacy-related questions, contact us at{' '}
              <a href="mailto:privacy@eduentry.com" className="text-indigo-600 hover:underline">privacy@eduentry.com</a>.
            </p>
          </section>

        </div>
      </main>

      <PublicFooter />
    </div>
  )
}
