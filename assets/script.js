document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector('.registration-form');
    const contactNumber = document.getElementById('contact-number');

    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

       
        const fields = form.querySelectorAll('input');
        for (let field of fields) {
            if (field.value === '') {
                alert('Please fill in all fields.');
                return;
            }
        }

        
        if (contactNumber.value.length !== 11) {
            alert('Please enter a valid 11-digit contact number.');
            return;
        }

        
        alert('Registration Successful!');
        form.submit();  
    });
});document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector('.registration-form');
    const contactNumber = document.getElementById('contact-number');

    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

       
        const fields = form.querySelectorAll('input');
        for (let field of fields) {
            if (field.value === '') {
                alert('Please fill in all fields.');
                return;
            }
        }

        
        if (contactNumber.value.length !== 11) {
            alert('Please enter a valid 11-digit contact number.');
            return;
        }

        
        alert('Registration Successful!');
        form.submit();  
    });
});