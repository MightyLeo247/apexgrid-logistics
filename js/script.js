const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
   
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        
        header.classList.remove('scrolled');
    }
});
const trackingForm = document.getElementById('tracking-form');
const trackingInput = document.getElementById('tracking-number');
const trackingStatus = document.getElementById('tracking-status');

if (trackingForm) {
    trackingForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        const trackingNumber = trackingInput.value.trim().toUpperCase();

       
        if (trackingNumber.length < 5) {
            displayStatus('Please enter a valid tracking number (min 5 characters).', 'error');
            return;
        }

        
        displayStatus('Searching logistics network...', 'loading');

        
        setTimeout(() => {
          
            const simulatedResponses = [
                `Shipment ${trackingNumber} is currently in transit to destination hub.`,
                `Shipment ${trackingNumber} is out for delivery.`,
                `Shipment ${trackingNumber} has been cleared at Customs.`
            ];
            
           
            const randomResponse = simulatedResponses[Math.floor(Math.random() * simulatedResponses.length)];
            
            displayStatus(randomResponse, 'success');
        }, 1500); 
    });
}


function displayStatus(message, state) {
    trackingStatus.style.display = 'block';
    trackingStatus.textContent = message;
    
    
    if (state === 'error') {
        trackingStatus.style.color = '#ff6b6b'; 
    } else if (state === 'loading') {
        trackingStatus.style.color = 'var(--brand-accent)'; 
    } else {
        trackingStatus.style.color = '#51cf66'; 
    }
}

  
const quoteForm = document.getElementById('quote-form');
const quoteResultBox = document.getElementById('quote-result');
const quotePriceDisplay = document.getElementById('quote-price');

if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();

        console.log("calculator is working!");

       
        const serviceMultiplier = parseFloat(document.getElementById('service-tier').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const distance = parseFloat(document.getElementById('distance').value);

        
        const baseFee = 50;
        const weightCost = weight * 0.5;
        const distanceCost = distance * 0.2;
        
        const totalCost = (baseFee + weightCost + distanceCost) * serviceMultiplier;

        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        });

        document.getElementById('quote-price').textContent = formatter.format(totalCost);
        document.getElementById('quote-result').style.display = 'block';
    });
} else {
    console.log( "Error: Could not find the form in HTML.");
}


const counters = document.querySelectorAll('.counter');
const speed = 200;
const observerOptions = {
    root: null,
    threshold: 0.5 
};

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                
               
                const inc = target / speed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
            observer.unobserve(counter); 
        }
    });
}, observerOptions);


counters.forEach(counter => {
    counterObserver.observe(counter);
});

const hamburger = document.getElementById('hamburger');
const desktopNav = document.querySelector('.desktop-nav'); 

if (hamburger) {
    hamburger.addEventListener('click', () => {
        desktopNav.classList.toggle('active'); 
        
        
        hamburger.classList.toggle('toggle');
    });
}
