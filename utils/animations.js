import gsap from "gsap"
import { CustomEase } from "gsap/CustomEase"

export const animatePageIn = () => {
  const bannerOne = document.getElementById("banner-1")
  const bannerTwo = document.getElementById("banner-2")
  const bannerThree = document.getElementById("banner-3")
  const bannerFour = document.getElementById("banner-4")

  if (bannerOne && bannerTwo && bannerThree && bannerFour) {
    const tl = gsap.timeline()

    tl.set([bannerOne, bannerTwo, bannerThree, bannerFour], {
      yPercent: 0,
    }).to([bannerOne, bannerTwo, bannerThree, bannerFour], {
      yPercent: -100,
      duration: 1, // Adjusting the duration to make it slower
      stagger: 0.045,
      ease: CustomEase.create("customEase", ".84,.03,.45,.79"),  // Slow initially, faster towards the end
    })
  }
}

export const animatePageOut = (href, router) => {
  const bannerOne = document.getElementById("banner-1")
  const bannerTwo = document.getElementById("banner-2")
  const bannerThree = document.getElementById("banner-3")
  const bannerFour = document.getElementById("banner-4")

  if (bannerOne && bannerTwo && bannerThree && bannerFour) {
    const tl = gsap.timeline()

    tl.set([bannerOne, bannerTwo, bannerThree, bannerFour], {
      yPercent: 100,
    }).to([bannerOne, bannerTwo, bannerThree, bannerFour], {
      yPercent: 0,
      duration: 1, // Adjusting the duration
      stagger: 0.045,
      ease: CustomEase.create("customEase", ".84,.03,.45,.79"),  // Slow initially, faster towards the end
      onComplete: () => {
        router.push(href)
      },
    })
  }
}
