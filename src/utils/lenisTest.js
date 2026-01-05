// Simple test to verify Lenis is working
export const testLenisIntegration = () => {
  console.log('🚀 Testing Lenis Integration...');
  
  // Check if Lenis is available globally
  if (window.lenis) {
    console.log('✅ Lenis instance found globally');
    console.log('📊 Lenis configuration:', {
      duration: window.lenis.options.duration,
      easing: window.lenis.options.easing.toString(),
      smooth: window.lenis.options.smooth
    });
    return true;
  } else {
    console.log('❌ Lenis instance not found');
    return false;
  }
};

// Test smooth scrolling functionality
export const testSmoothScroll = (targetId = 'about') => {
  if (window.lenis) {
    console.log(`🎯 Testing smooth scroll to: ${targetId}`);
    const element = document.getElementById(targetId);
    if (element) {
      window.lenis.scrollTo(element, {
        duration: 2,
        offset: -80
      });
      console.log('✅ Smooth scroll initiated');
    } else {
      console.log(`❌ Element with id "${targetId}" not found`);
    }
  }
};