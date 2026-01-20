 import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const NewArrivals = () => {
  const scrollRef = useRef(null);

  // intervals & timers refs
  const autoScrollRef = useRef(null);
  const holdScrollRef = useRef(null);
  const resumeTimeoutRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Drag state
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);

  const newArrivalsData = [
     { 
       _id: "1",
        name: "Ruffle Sleeves Top",
         price: 1200,
          images: [
           {
              url: "http://image26.stylesimo.com/o_img/2017/12/10/249599-10508865/women-s-off-shoulder-loose-fit-ruffle-blouse.jpg", 
             altText: "Ruffle Sleeves Top" }
            ]
           },
    {
       _id: "2",
        name: "V-neck wrap top",
         price: 1200, 
          images:
           [
            {
               url: "https://www.reitmans.com/on/demandware.static/-/Sites-Reitmans-catalog/default/dw0171e5b4/images/xlarge/reitmans_469949_101_3.jpg",
                altText: "Stylish Jacket" 
 }
      ] 
    },
    { 
      _id: "3",
       name: "Baggy Jeans",
        price: 1200,
         images:
          [
            {
               url: "https://images-cdn.ubuy.co.in/633ff7cdcb923044fc44f946-2022-autumn-new-streetwear-baggy-jeans.jpg",
                altText: "BAggy Jeans " 
              }
            ]
           },
    { 
      _id: "4",
       name: " Shirts ", 
       price: 1200,
        images: 
        [
          { 
            url: "https://assets.vogue.com/photos/649090dfc805bb9571b62a66/master/w_1600%2Cc_limit/milan_mens_ss24_street_style_acielle_day4_014.jpg",
              altText: "Shirts" 
             }
           ] 
         },
     {
        _id: "5",
         name: "Stylish Jacket",
          price: 1200, 
          images:
           [
             { 
               url: "https://images.squarespace-cdn.com/content/v1/54661df4e4b0c1af99306b69/1492346736333-1EQ8XJ7AA06OHAX7IZIG/0G9A6558.jpg", 
               altText: "Stylish Jacket" }
             ]
            },
     { 
       _id: "6",
        name: "Classic button up shirts",
         price: 1200, 
         images: 
         [
           {
              url: "https://anninc.scene7.com/is/image/LO/756096_9000_B1?$315x363$,https://anninc.scene7.com/is/image/LO/756096_9000_B2?$315x363$,https://anninc.scene7.com/is/image/LO/756096_9000_D1?$315x363$", altText: "Classic button up shirts" 
             }
           ] 
         },
     { 
      _id: "7", 
      name: "Cropped Training Hoodies",
       price: 1200, 
       images: 
       [
        {
           url: "https://images.puma.net/images/523868/01/mod01/fnd/KSA/",
            altText: "Cropped Training Hoodies" 
          }
        ]
       },
    { 
      _id: "8",
       name: "Cord Sets ",
        price: 1200,
         images: 
         [
          {
             url: "http://godevil.in/cdn/shop/articles/cord-sets-for-men-the-ultimate-fusion-of-comfort-and-class-with-godevil-108056.jpg?v=1695317952", altText: "Cord Sets " }
            ] 
          },
    { 
      _id: "9",
       name: "Trench Coat",
        price: 58.99,
         images:
          [
            { url: "https://handcmediastorage.blob.core.windows.net/productimages/CO/COPDB274-E30-178241-1400px-1820px.jpg",
               altText: "Trench Coat" 
              }
            ] 
          },
    { 
      _id: "10",
       name: "Tooling Denim Short One-Piece",
        price: 11.401,
         images: 
         [
          { 
            url: "https://cdn.shopify.com/s/files/1/0602/0323/7618/products/O1CN01HYRqKC2BnT2FTHW2p__2209219178383.jpg?v=1678862036&width=1445",
            altText: "Tooling Denim Short One-Piece"
            }
           ] 
         },
 ];


  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft < max - 1);
  };

  // ---------- AUTO SCROLL ----------
  const startAutoScroll = () => {
    if (autoScrollRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    // every 16ms move 1px (tweak for speed)
    autoScrollRef.current = setInterval(() => {
      const elInner = scrollRef.current;
      if (!elInner) return;
      // if content fits, do nothing
      if (elInner.scrollWidth <= elInner.clientWidth) return;
      if (elInner.scrollLeft + elInner.clientWidth >= elInner.scrollWidth - 1) {
        // loop to start
        elInner.scrollLeft = 0;
      } else {
        elInner.scrollLeft = elInner.scrollLeft + 1;
      }
      updateScrollButtons();
    }, 16);
  };

  const stopAutoScroll = () => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  };

  // Pause auto-scroll temporarily (and resume after ms)
  const pauseAutoScrollTemporarily = (ms = 2000) => {
    stopAutoScroll();
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      // only restart if not dragging
      if (!isDragging) startAutoScroll();
    }, ms);
  };

  // ---------- HOLD-TO-SCROLL (buttons) ----------
  const startHoldScroll = (direction) => {
    if (holdScrollRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    holdScrollRef.current = setInterval(() => {
      const elInner = scrollRef.current;
      if (!elInner) return;
      const max = elInner.scrollWidth - elInner.clientWidth;
      if (direction === "left") {
        elInner.scrollLeft = Math.max(0, elInner.scrollLeft - 8);
        if (elInner.scrollLeft <= 0) stopHoldScroll();
      } else {
        elInner.scrollLeft = Math.min(max, elInner.scrollLeft + 8);
        if (elInner.scrollLeft >= max) stopHoldScroll();
      }
      updateScrollButtons();
    }, 16);
  };

  const stopHoldScroll = () => {
    if (holdScrollRef.current) {
      clearInterval(holdScrollRef.current);
      holdScrollRef.current = null;
    }
  };

  // ---------- BUTTON ACTIONS ----------
  const onClickScroll = (direction) => {
    pauseAutoScrollTemporarily(2000); // pause auto scroll then resume
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === "left" ? -300 : 300;
    // immediate jump (reliable)
    el.scrollLeft = Math.max(0, Math.min(el.scrollLeft + amount, el.scrollWidth - el.clientWidth));
    updateScrollButtons();
  };

  // ---------- DRAG (mouse/touch) ----------
  const handleMouseDown = (e) => {
    // If pointer is on a button, don't start dragging (buttons have z-index)
    const el = scrollRef.current;
    if (!el) return;
    pauseAutoScrollTemporarily(2000);
    setIsDragging(true);
    setStartX(e.pageX - el.offsetLeft);
    setScrollStart(el.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - startX;
    el.scrollLeft = scrollStart - walk;
    updateScrollButtons();
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    // resume auto after short delay
    pauseAutoScrollTemporarily(1200);
  };

  // ---------- lifecycle ----------
  useEffect(() => {
    updateScrollButtons();
    startAutoScroll();

    const el = scrollRef.current;
    if (!el) return;
    // keep buttons state in sync on scroll/resize
    const onScroll = () => updateScrollButtons();
    const onResize = () => updateScrollButtons();

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      stopAutoScroll();
      stopHoldScroll();
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto text-center mb-10 relative">
        <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest styles straight off the runway.
        </p>

        {/* Buttons: z-50 so they are clickable over the content */}
        <div className="absolute right-0 bottom-[-30px] flex space-x-2 z-50">
          <button
            onMouseDown={() => {
              pauseAutoScrollTemporarily(3000);
              startHoldScroll("left");
            }}
            onMouseUp={() => {
              stopHoldScroll();
              pauseAutoScrollTemporarily(1200);
            }}
            onMouseLeave={() => {
              stopHoldScroll();
            }}
            onTouchStart={() => {
              pauseAutoScrollTemporarily(3000);
              startHoldScroll("left");
            }}
            onTouchEnd={() => {
              stopHoldScroll();
              pauseAutoScrollTemporarily(1200);
            }}
            onClick={() => onClickScroll("left")}
            disabled={!canScrollLeft}
            className={`p-2 rounded border ${canScrollLeft ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
            aria-label="Scroll Left"
            type="button"
          >
            <FiChevronLeft className="text-2xl" />
          </button>

          <button
            onMouseDown={() => {
              pauseAutoScrollTemporarily(3000);
              startHoldScroll("right");
            }}
            onMouseUp={() => {
              stopHoldScroll();
              pauseAutoScrollTemporarily(1200);
            }}
            onMouseLeave={() => {
              stopHoldScroll();
            }}
            onTouchStart={() => {
              pauseAutoScrollTemporarily(3000);
              startHoldScroll("right");
            }}
            onTouchEnd={() => {
              stopHoldScroll();
              pauseAutoScrollTemporarily(1200);
            }}
            onClick={() => onClickScroll("right")}
            disabled={!canScrollRight}
            className={`p-2 rounded border ${canScrollRight ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
            aria-label="Scroll Right"
            type="button"
          >
            <FiChevronRight className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Scrollable content: hide scrollbar via the .scrollbar-hide class in global CSS */}
      <div
        ref={scrollRef}
        className={`container mx-auto overflow-x-auto flex space-x-6 relative ${isDragging ? "cursor-grabbing" : "cursor-grab"} scrollbar-hide`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={(e) => {
          // start drag on touch
          pauseAutoScrollTemporarily(2000);
          const touch = e.touches[0];
          if (!touch) return;
          const el = scrollRef.current;
          setIsDragging(true);
          setStartX(touch.pageX - (el?.offsetLeft || 0));
          setScrollStart(el?.scrollLeft || 0);
        }}
        onTouchMove={(e) => {
          if (!isDragging) return;
          const touch = e.touches[0];
          if (!touch) return;
          const el = scrollRef.current;
          const x = touch.pageX - (el?.offsetLeft || 0);
          const walk = x - startX;
          el.scrollLeft = scrollStart - walk;
          updateScrollButtons();
        }}
        onTouchEnd={() => {
          setIsDragging(false);
          pauseAutoScrollTemporarily(1200);
        }}
      >
        {newArrivalsData.map((product) => (
          <div key={product._id} className="flex-shrink-0 w-[220px] sm:w-[250px] lg:w-[280px] relative">
            <img
              src={product.images[0]?.url || "https://via.placeholder.com/300"}
              alt={product.name}
              className="w-full h-[400px] object-cover rounded-lg"
              draggable="false"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md text-white p-4 rounded-b-lg">
              <Link to={`/product/${product._id}`} className="block">
                <h3 className="mt-2 font-semibold">{product.name}</h3>
                <p className="mt-1 text-gray-200">${product.price}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;


