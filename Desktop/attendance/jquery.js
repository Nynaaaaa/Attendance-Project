$(document).ready(function() {
    // Exercice 5: Surlignement au survol et clic
    $('#attendanceTable tbody').on('mouseenter', 'tr', function() {
        $(this).addClass('highlighted');
    }).on('mouseleave', 'tr', function() {
        $(this).removeClass('highlighted');
    });
    
    $('#attendanceTable tbody').on('click', 'tr', function() {
        const lastName = $(this).find('td:eq(0)').text();
        const firstName = $(this).find('td:eq(1)').text();
        const absences = $(this).find('td:eq(14)').text();
        
        alert(Étudiant: ${firstName} ${lastName}\nAbsences: ${absences});
    });
    
    // Exercice 6: Surligner les excellents étudiants
    $('#highlightExcellent').click(function() {
        // Retirer l'animation précédente
        $('.excellent-student').removeClass('excellent-student');
        
        // Trouver les étudiants avec moins de 3 absences
        $('#attendanceTable tbody tr').each(function() {
            const absences = parseInt($(this).find('td:eq(14)').text());
            if (absences < 3) {
                $(this).addClass('excellent-student');
                
                // Animation de changement de couleur
                $(this).animate({
                    backgroundColor: '#27ae60'
                }, 1000, function() {
                    $(this).animate({
                        backgroundColor: '#d4edda'
                    }, 1000);
                });
            }
        });
    });
    
    // Réinitialiser les couleurs
    $('#resetColors').click(function() {
        $('.excellent-student').removeClass('excellent-student');
        $('#attendanceTable tbody tr').css('background-color', '');
    });
    
    // Exercice 7: Recherche par nom
    $('#searchInput').on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        
        $('#attendanceTable tbody tr').each(function() {
            const lastName = $(this).find('td:eq(0)').text().toLowerCase();
            const firstName = $(this).find('td:eq(1)').text().toLowerCase();
            
            if (lastName.includes(searchTerm) || firstName.includes(searchTerm)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });
    
    // Exercice 7: Trier par absences (croissant)
    $('#sortAbsences').click(function() {
        const rows = $('#attendanceTable tbody tr').get();
        
        rows.sort(function(a, b) {
            const aAbsences = parseInt($(a).find('td:eq(14)').text());
            const bAbsences = parseInt($(b).find('td:eq(14)').text());
            
            return aAbsences - bAbsences;
        });
        
        $.each(rows, function(index, row) {
            $('#attendanceTable tbody').append(row);
        });
        
        $('#sortMessage').text('Tri actuel: par absences (croissant)');
    });
    
    // Exercice 7: Trier par participation (décroissant)
    $('#sortParticipation').click(function() {
        const rows = $('#attendanceTable tbody tr').get();
        
        rows.sort(function(a, b) {
            const aParticipation = parseInt($(a).find('td:eq(15)').text());
            const bParticipation = parseInt($(b).find('td:eq(15)').text());
            
            return bParticipation - aParticipation;
        });
        
        $.each(rows, function(index, row) {
            $('#attendanceTable tbody').append(row);
        });
        
        $('#sortMessage').text('Tri actuel: par participation (décroissant)');
    });
});