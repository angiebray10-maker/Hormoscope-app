import React from 'react';
import { Link } from 'react-router-dom';
import BackButton from '../components/BackButton';

// Instructional Guide — the one home for how to use HORMOscope, living on
// the Profile tab next to the Founder's Note (Angelita, Oct 17; rewritten
// shorter and plainer Oct 31, 2026, to match the app as it now stands:
// three tabs, read-only Home, all logging in Journal, Attunement holding
// partner sync, Gifts holding the wishlist and Gift Catalog, Profile
// holding account settings and your phase colors).
export default function GuidePage() {
  return (
    <div className="min-h-screen pb-32 lg:pl-80" style={{ background: '#0B0B1E' }} data-testid="guide-page">
      <div className="w-full max-w-2xl mx-auto px-6 sm:px-10 lg:px-12 pt-6 sm:pt-10">
        <BackButton fallback="/profile" label="Back to Profile" className="mb-8" />

        <h1 className="text-3xl sm:text-4xl text-white mb-3" data-testid="guide-title">
          Instructional Guide
        </h1>
        <p className="text-[#c9b8f0] text-sm sm:text-base mb-10">
          How to use HORMOscope, in plain steps.
        </p>

        <div className="space-y-10 text-[#d4d4e0] text-sm sm:text-base leading-relaxed" data-testid="guide-body">
          <section data-testid="guide-overview">
            <h2 className="text-xl sm:text-2xl text-white mb-3">What HORMOscope does</h2>
            <p className="mb-3">HORMOscope has three tabs. Your Home tab is one long page: Home at the top, where you read your day, then Journal, where you log it, then Share your cycle at the bottom. The middle tab is Gifts, with your wishlist and the Gift Catalog. The last tab is Profile, with your reminder settings, your phase colors, and the legal and privacy pages.</p>
            <p className="mb-3">Your daily reads come from your cycle and what you log, not from astrology.</p>
          </section>
          <section data-testid="guide-home">
            <h2 className="text-xl sm:text-2xl text-white mb-3">Home</h2>
            <p className="mb-3">Home is read only. There is nothing to log and no questions to answer here. All of that lives in Journal.</p>
            <p className="mb-3">At the top, the big day peach tells you where you are: You are on day N, inside the peach, glowing in your phase color. Each phase has its own color: red for menstrual, blue for follicular, green for ovulatory and purple for luteal. You will see the same colors in the Journal calendar.</p>
            <p className="mb-3">Home also shows your estimated next period, your Daily Read for today, the daily recipe and vitamins, and your daily affirmation. The HORMOscope logo rests at the bottom of the page.</p>
          </section>
          <section data-testid="guide-journal">
            <h2 className="text-xl sm:text-2xl text-white mb-3">Journal</h2>
            <p className="mb-3">All logging lives in Journal. The calendar sits at the top. Its days wear their phase colors, with markers for period days, intimate days, and estimated fertile and ovulation days.</p>
            <p className="mb-3">Tap any day to open it. Your writing comes first: your note for that day, right under the day. Under it, one button, &ldquo;How do you feel today?&rdquo;, opens everything else in one place: your mood and feelings, your energy, symptoms, cravings, sleep, your period collection method, and supplements and vitamins. Every tap saves to that day.</p>
            <p className="mb-3">On any day you can add or remove your period and set its flow, mark intimacy, and use Reset period to set a new Day 1. You can change or delete anything on any day later.</p>
            <p className="mb-3">Under the calendar is your history: your past days by month and by year, and a chart of your cycles with your mood and energy trends.</p>
            <p className="mb-3">Fertile and ovulation days are estimates from the period dates you log. They are not measurements. HORMOscope is for awareness, not contraception.</p>
            <p className="mb-3">Your entries are yours. Your journal is never shared with anyone, not even a linked partner.</p>
          </section>
          <section data-testid="guide-attuned">
            <h2 className="text-xl sm:text-2xl text-white mb-3">Share your cycle</h2>
            <p className="mb-3">At the bottom of your Home tab you can share your cycle with someone close, so they can follow it with you.</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li><strong>With her:</strong> she gets a link that starts her at the beginning, with her own account. When she enters your code in the Partner Hub, your accounts link and you follow each other both ways.</li>
              <li><strong>Partner without a cycle:</strong> they get a view of your phase, what it may feel like, and how to show up for you.</li>
              <li><strong>With him:</strong> he gets a link straight to a simple page with your cycle. No app, no account for him.</li>
              <li><strong>Sharing choices:</strong> you pick what your partner sees. Your journal and your intimacy log are always only yours: they are never shared, and there is no setting that changes that. You can also share your daily log and your note. Anything you leave off is never sent.</li>
            </ul>
          </section>
          <section data-testid="guide-gifts">
            <h2 className="text-xl sm:text-2xl text-white mb-3">Gifts</h2>
            <p className="mb-3">Gifts holds your wishlist and the Gift Catalog, Angelita&apos;s picks on Amazon. Tap a heart to add a piece to your wishlist, tap a name to see it on Amazon. Your saved wishlist picks are yours, and they stay put until you take them off.</p>
          </section>
          <section data-testid="guide-profile">
            <h2 className="text-xl sm:text-2xl text-white mb-3">Profile</h2>
            <p className="mb-3">Profile holds your name, the conditions you live with (like PMDD, PCOS or endometriosis), your phase colors, and your account. You can sign out here, and delete your account and data here at any time.</p>
            <p className="mb-3">Profile is also where the Founder&apos;s Note, this guide and the App Map live. What your partner can see is chosen in Share your cycle, not here.</p>
          </section>
          <section data-testid="guide-appmap">
            <h2 className="text-xl sm:text-2xl text-white mb-3">App Map</h2>
            <p className="mb-3">Lost? The <Link to="/app-map" className="text-[#FF4F9A] underline">App Map</Link> lists every section of HORMOscope with a link straight to it.</p>
          </section>
          <p className="text-[#F4D3DC] text-center pt-4">
            Your body has been telling you the truth all along. HORMOscope just helps you read it.
          </p>
        </div>
      </div>
    </div>
  );
}
