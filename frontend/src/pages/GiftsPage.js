import React from 'react';
import AttunementGifts from '../components/AttunementGifts';
import TabFooter from '../components/TabFooter';

// v69 (Angelita, Nov 27, 2026): the wishlist is back, on its own
// tab. Gift wishlist and Gift Catalog live here, separate from
// Home and Journal and from Profile, with her Amazon tag
// (hormoscope20-20) on every Amazon link. Partner sync stays
// where it is, on the main tab; this tab is gifts only. Saved
// wishlist picks were never deleted, so her list is still here.
export default function GiftsPage() {
  return (
    <div className="lg:pl-64" data-testid="gifts-page">
      <div className="max-w-2xl mx-auto px-5 pt-6 pb-28 lg:pb-8">
        <div className="mb-4">
          <h1 className="text-3xl text-white" style={{ fontFamily: "'Poiret One', sans-serif" }}>Gifts</h1>
          <p className="text-sm mt-1" style={{ fontFamily: 'Poppins, sans-serif', color: '#CFC3CC' }}>
            Your wishlist and the Gift Catalog, all in one place.
          </p>
        </div>
        <AttunementGifts />
        <p className="text-center text-[11px] mt-2" style={{ fontFamily: 'Poppins, sans-serif', color: '#B4B0C8' }}>
          As an Amazon Associate, HORMOscope earns from qualifying purchases.
        </p>
        <div className="mt-8">
          <TabFooter />
        </div>
      </div>
    </div>
  );
}
