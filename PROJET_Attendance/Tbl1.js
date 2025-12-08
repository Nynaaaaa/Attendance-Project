
$(document).ready(function() { //document objet pour modifier html
    // Données initiales (exemple)


    const initialStudents = [
        { id: "1001", lastName: "Ahmed", firstName: "Sara", sessions: [true, true, false, false, false, false], participations: [true, false, false, false, false, false] },
        { id: "1002", lastName: "Yacine", firstName: "Ali", sessions: [true, false, true, true, true, true], participations: [false, true, true, true, true, true] },
        { id: "1003", lastName: "Houcine", firstName: "Rania", sessions: [true, true, false, true, true, false], participations: [true, false, false, true, false, false] }
    ];

    let students = [...initialStudents];
    let charts = {};

    // Initialisation
    function init() {
        renderTable();
        updateCharts();
        setupEventListeners();
    }

    
    function renderTable() {
        const tableBody = $('#tableBody');//$() instruction jquery pour selectonner ou modifier des elements
        tableBody.empty();

        students.forEach((student, index) => {
            const absences = countAbsences(student);
            const participations = countParticipations(student);
            const message = generateMessage(absences, participations);
            const rowClass = getRowClass(absences);

            const row = $('<tr>').addClass(rowClass);
            
           
row.append($('<td>').text(student.lastName));
row.append($('<td>').text(student.firstName));

for (let i = 0; i < 6; i++) {
    // Présence
    const presenceCell = $('<td>').addClass('checkbox-cell');//add class ajouter une classe a html
    const presenceCheckbox = $('<input>', {
        type: 'checkbox',
        'data-student': index,
        'data-type': 'session',
        'data-session': i
    });
    if (student.sessions[i]) presenceCheckbox.prop('checked', true);
    presenceCell.append(presenceCheckbox);
    row.append(presenceCell);//.append ajout dun element a lafin 
    
    // Participation
    const participationCell = $('<td>').addClass('checkbox-cell');
    const participationCheckbox = $('<input>', {
        type: 'checkbox',
        'data-student': index,
        'data-type': 'participation',
        'data-session': i
    });
    if (student.participations[i]) participationCheckbox.prop('checked', true);
    participationCell.append(participationCheckbox);
    row.append(participationCell);
}

row.append($('<td>').text(absences));//ajouter new ligne with Jquerry dynamiquement
row.append($('<td>').text(participations));
row.append($('<td>').text(message));

            
            tableBody.append(row);
        });
    }


    // Compter les absences
    function countAbsences(student) {
        return student.sessions.filter(session => !session).length;
    }

    // Compter les participations
    function countParticipations(student) {
        return student.participations.filter(participation => participation).length;
    }

    // Generer le message selon les absences et participations
    function generateMessage(absences, participations) {
        if (absences < 3) {
            if (participations >= 4) {
                return "Bon assiduité - Excellente participation";
            } else {
                return "Bon assiduité - Vous devez participer davantage";
            }
        } else if (absences >= 3 && absences <= 4) {
            if (participations >= 3) {
                return "Attention - assiduité moyenne - Participation correcte";
            } else {
                return "Attention - assiduité faible - Vous devez participer davantage";
            }
        } else {
            if (participations >= 3) {
                return "Exclu - trop d'absences - Participation correcte";
            } else {
                return "Exclu - trop d'absences - Vous devez participer davantage";
            }
        }
    }


    // Obtenir la classe CSS selon le nombre d'absences
    function getRowClass(absences) {
        if (absences < 3) {
            return "good-attendance";
        } else if (absences >= 3 && absences <= 4) {
            return "warning-attendance";
        } else {
            return "bad-attendance";
        }
    }


// Mettre a jour les graphiques
    function updateCharts() {
        const attendanceData = students.map(student => countAbsences(student));
        const participationData = students.map(student => countParticipations(student));
        const studentNames = students.map(student => `${student.firstName} ${student.lastName}`);

        // Graphique des absences
        if (charts.attendance) {
            charts.attendance.destroy();
        }
        
        const attendanceCtx = document.getElementById('attendanceChart').getContext('2d');
        charts.attendance = new Chart(attendanceCtx, {
            type: 'bar',
            data: {
                labels: studentNames,
                datasets: [{
                    label: 'Nombre d\'absences',
                    data: attendanceData,
                    backgroundColor: attendanceData.map(absences => {
                        if (absences < 3) return 'rgba(40, 167, 69, 0.7)';
                        if (absences >= 3 && absences <= 4) return 'rgba(255, 193, 7, 0.7)';
                        return 'rgba(220, 53, 69, 0.7)';
                    }),
                    borderColor: attendanceData.map(absences => {
                        if (absences < 3) return 'rgba(40, 167, 69, 1)';
                        if (absences >= 3 && absences <= 4) return 'rgba(255, 193, 7, 1)';
                        return 'rgba(220, 53, 69, 1)';
                    }),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Nombre d\'absences'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Étudiants'
                        }
                    }
                }
            }
        });

        // Graphique des participations
        if (charts.participation) {
            charts.participation.destroy();
        }
        
        const participationCtx = document.getElementById('participationChart').getContext('2d');
        charts.participation = new Chart(participationCtx, {
            type: 'bar',
            data: {
                labels: studentNames,
                datasets: [{
                    label: 'Nombre de participations',
                    data: participationData,
                    backgroundColor: 'rgba(54, 162, 235, 0.7)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 6,
                        title: {
                            display: true,
                            text: 'Nombre de participations'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Étudiants'
                        }
                    }
                }
            }
        });
    }

    // Configuration des event listener
    function setupEventListeners() {
         
        // Validation du formulaire
        $('#studentForm').on('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                addStudent();
            }
        });
$('#showReportBtn').on('click',function(){
    $('html,body').animate({scrollTop:$('#reportSection').offset().top},800);
});
        // Validation 
        $('#studentId').on('input', function() {
            validateStudentId();
        });

        $('#lastName').on('input', function() {
            validateName($(this), $('#lastNameError'));
        });


$('#firstName').on('input', function() {
            validateName($(this), $('#firstNameError'));
        });

        // Gestion des cases a cocher
        $('#tableBody').on('change', 'input[type="checkbox"]', function() {
            const studentIndex = $(this).data('student');
            const sessionIndex = $(this).data('session');
            const type = $(this).data('type');
            
            if (type === 'session') {
                students[studentIndex].sessions[sessionIndex] = $(this).is(':checked');
            } else if (type === 'participation') {
                students[studentIndex].participations[sessionIndex] = $(this).is(':checked');
            }
            
            renderTable();

            updateCharts();
        });
           
        // Clic sur une ligne du tableau
        $('#tableBody').on('click', 'tr', function(e) {
            
            if ($(e.target).closest('input[type="checkbox"]').length) return;

            const lastName = $(this).find('td:eq(0)').text();
            const firstName = $(this).find('td:eq(1)').text();
            const absences = $(this).find('td:eq(14)').text();
            
            const message = `Nom complet: ${lastName} ${firstName}\nNombre d'absences: ${absences}`;
            alert(message);
        });
        // Filtrer le tableau au fur et à mesure que l'utilisateur tape
$('#searchInput').on('input', function() {
    const searchTerm = $(this).val().toLowerCase();
    //tri par abscences
$('#sortAbsencesBtn').click(function() {
    const rows = $('#tableBody tr').get();

    rows.sort(function(a, b) {
        const absA = parseInt($(a).find('td').eq(14).text());
        const absB = parseInt($(b).find('td').eq(14).text());
        return absA - absB;
    });

    $('#tableBody').empty().append(rows);

    //  Afficher le message
    $('#sortMessage').text("Currently sorted by absences (ascending)");
});
//tri par participations
$('#sortParticipationBtn').click(function() {
    const rows = $('#tableBody tr').get();

    rows.sort(function(a, b) {
        const partA = parseInt($(a).find('td').eq(15).text());
        const partB = parseInt($(b).find('td').eq(15).text());
        return partB - partA; // tri décroissant
    });

    $('#tableBody').empty().append(rows);

    // Afficher le message
    $('#sortMessage').text("Currently sorted by participation (descending)");
});

    $('#tableBody tr').filter(function() {
        const lastName = $(this).find('td:eq(0)').text().toLowerCase();
        const firstName = $(this).find('td:eq(1)').text().toLowerCase();

        // Affiche seulement si Last Name ou First Name contient le terme recherché
        $(this).toggle(lastName.includes(searchTerm) || firstName.includes(searchTerm));});});
        // Bouton Highlight
$('#highlightBtn').on('click', function() {
    $('#tableBody tr').each(function() {
        const absences = parseInt($(this).find('td').eq(14).text());

        if (!isNaN(absences) && absences < 3) {
            $(this).css('background-color', 'yellow');
        }
    });
});
// Trier par absences (croissant)
$('#sortAbsencesBtn').on('click', function () {
    const rows = $('#tableBody tr').get();

    rows.sort(function (a, b) {
        const absA = parseInt($(a).find('td').eq(14).text());//la colonne 15 c  labscence
        const absB = parseInt($(b).find('td').eq(14).text());
        return absA - absB;
    });

    $('#tableBody').empty().append(rows);
});

// Trier par participations (décroissant)
$('#sortParticipationBtn').on('click', function () {
    const rows = $('#tableBody tr').get();

    rows.sort(function (a, b) {
        const partA = parseInt($(a).find('td').eq(15).text());
        const partB = parseInt($(b).find('td').eq(15).text());
        return partB - partA;
    });

    $('#tableBody').empty().append(rows);
});


// Bouton Reset
$('#resetBtn').on('click', function() {
    $('#tableBody tr').css('background-color', '');
});

$('#sortAbsencesBtn').click(function() {
    const rows = $('#tableBody tr').get();

    rows.sort(function(a, b) {
        const absA = parseInt($(a).find('td.absences').text());
        const absB = parseInt($(b).find('td.absences').text());
        return absA - absB; // tri croissant
    });

    $('#tableBody').empty().append(rows);
});

$('#sortParticipationBtn').click(function() {
    const rows = $('#tableBody tr').get();

    rows.sort(function(a, b) {
        const partA = parseInt($(a).find('td.participations').text());
        const partB = parseInt($(b).find('td.participations').text());
        return partB - partA; // tri décroissant
    });

    $('#tableBody').empty().append(rows);
});


    }

    // Validation du formulaire
    function validateForm() {
        const isIdValid = validateStudentId();
        const isLastNameValid = validateName($('#lastName'), $('#lastNameError'));
        const isFirstNameValid = validateName($('#firstName'), $('#firstNameError'));
        
        return isIdValid && isLastNameValid && isFirstNameValid;
    }

    // Validation de l'ID etudiant
    function validateStudentId() {
        const studentId = $('#studentId').val();
        const idError = $('#idError');
        
        if (studentId === '') {
            idError.text('L\'ID étudiant est requis');
            return false;
        }
        
        if (!/^\d+$/.test(studentId)) {
            idError.text('L\'ID étudiant doit contenir uniquement des chiffres');
            return false;
        }
        
        // Verifier si l'ID existe deja
        if (students.some(student => student.id === studentId)) {
            idError.text('Cet ID étudiant existe déjà');
            return false;
        }
        
        idError.text('');
        return true;
    }

    // Valider nom/prenom
    function validateName(input, errorElement) {
        const name = input.val();
        
        if (name === '') {
            errorElement.text('Ce champ est requis');
            return false;
        }
        
        if (!/^[a-zA-ZÀ-ÿ\s\-']+$/.test(name)) {
            errorElement.text('Ce champ ne doit contenir que des lettres');
            return false;
        }
        
        errorElement.text('');
        return true;
    }

    // Ajouter un etudiant
    function addStudent() {
        const studentId = $('#studentId').val();
        const lastName = $('#lastName').val();
        const firstName = $('#firstName').val();
        
        const newStudent = {
            id: studentId,
            lastName: lastName,
            firstName: firstName,
            sessions: [false, false, false, false, false, false],
            participations: [false, false, false, false, false, false]
        };
        
        students.push(newStudent);
        renderTable();
        updateCharts();
       
        // Reinitialiser le formulaire
        $('#studentForm')[0].reset();
        $('.error-message').text('');
        alert("Student added successfully !");//msgpopup
    }

   
    init();//oblige
 
  });

  



