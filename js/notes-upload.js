// Function to check for uploaded notes
function checkForUploadedNotes() {
    // Check if there's an uploaded file for this specific unit
    // Get unit number based on position in the units array
    const unitsArray = ['Introduction to C', 'Variables and Data Types', 'Control Structures', 'Functions', 'Arrays and Pointers'];
    const unitIndex = unitsArray.indexOf(selectedUnit);
    const unitNumber = unitIndex >= 0 ? (unitIndex + 1).toString() : '1';
    const expectedFilename = selectedCourse + '_' + selectedSubject.replace(/[\r\n\s]/g, '') + '_Unit' + unitNumber + '.pdf';

    console.log('DEBUG: Looking for file:', expectedFilename);
    console.log('DEBUG: selectedCourse:', selectedCourse);
    console.log('DEBUG: selectedSubject:', selectedSubject);
    console.log('DEBUG: selectedUnit:', selectedUnit);
    console.log('DEBUG: unitNumber:', unitNumber);
    console.log('DEBUG: Full URL being fetched:', '/uploads/' + expectedFilename);

    // Try to fetch the uploaded file
    fetch('/uploads/' + expectedFilename)
        .then(response => {
            console.log('DEBUG: Fetch response status:', response.status);
            if (response.ok) {
                // File exists, show it
                console.log('DEBUG: File found! Displaying uploaded note');
                displayUploadedNote(expectedFilename);
            } else {
                // File doesn't exist, show default notes
                console.log('DEBUG: File not found, showing default notes');
                displayDefaultNotes();
            }
        })
        .catch((error) => {
            // Error fetching, show default notes
            console.log('DEBUG: Error fetching file:', error);
            displayDefaultNotes();
        });
}

function displayUploadedNote(filename) {
    const notesContent = document.getElementById('notes-content');

    const noteCard = document.createElement('div');
    noteCard.className = 'note-card';
    noteCard.innerHTML = `
        <div class="note-header">
            <div class="note-title">
                <span class="note-icon">📄</span>
                <h3>${selectedSubject} - ${selectedUnit}</h3>
            </div>
            <div class="note-type">PDF</div>
        </div>
        <div class="note-content">
            <p>📚 <strong>Official course notes uploaded by instructor</strong></p>
            <p>Complete study material covering all key concepts and topics for ${selectedUnit}.</p>
            <div class="note-stats">
                <span>📁 Type: PDF Document</span>
                <span>🎯 Level: ${selectedCourse.toUpperCase()}</span>
                <span>📖 Subject: ${selectedSubject}</span>
            </div>
        </div>
        <div class="note-actions">
            <button class="btn btn-primary" onclick="openPDFPopup('/uploads/${filename}', '${filename}')" style="width: 100%;">
                <span>📖</span> Read & Download
            </button>
        </div>
    `;

    notesContent.appendChild(noteCard);
}

function displayDefaultNotes() {
    const notesContent = document.getElementById('notes-content');

    // Default notes collection when no uploaded file exists
    const notesCollection = [
        {
            title: selectedUnit + ' - Complete Study Notes',
            content: 'Comprehensive study material covering all key concepts, definitions, and theoretical aspects of ' + selectedUnit + '. Perfect for examination preparation with detailed explanations and examples.',
            type: 'PDF',
            size: '2.5 MB',
            pages: '45 pages'
        },
        {
            title: selectedUnit + ' - Practice Questions & Solutions',
            content: 'Extensive collection of practice questions with step-by-step solutions. Includes previous year questions, mock tests, and difficulty-wise categorized problems to enhance your problem-solving skills.',
            type: 'PDF',
            size: '1.8 MB',
            pages: '30 pages'
        },
        {
            title: selectedUnit + ' - Quick Revision Notes',
            content: 'Concise revision material perfect for last-minute preparation. Contains important formulas, key points, diagrams, and memory tricks for quick recall during exams.',
            type: 'PDF',
            size: '950 KB',
            pages: '15 pages'
        }
    ];

    notesCollection.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        noteCard.innerHTML = `
            <div class="note-header">
                <div class="note-title">
                    <span class="note-icon">📄</span>
                    <h3>${note.title}</h3>
                </div>
                <div class="note-type">${note.type}</div>
            </div>
            <div class="note-content">
                <p>${note.content}</p>
                <div class="note-stats">
                    <span>📁 Size: ${note.size}</span>
                    <span>📖 Pages: ${note.pages}</span>
                    <span>🎯 Level: ${selectedCourse.toUpperCase()}</span>
                </div>
            </div>
            <div class="note-actions">
                <button class="btn btn-primary" onclick="viewNote('sample')" style="width: 100%;">
                    <span>📖</span> Read & Download
                </button>
            </div>
        `;
        notesContent.appendChild(noteCard);
    });
}

// Helper functions for note actions
function viewNote(url) {
    if (url === 'sample') {
        alert('This is a sample note. Real notes will be available once uploaded by the instructor.');
        return;
    }
    window.open(url, '_blank');
}

function openPDFPopup(url, filename) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
    `;

    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 10px;
        width: 90%;
        height: 90%;
        max-width: 1000px;
        position: relative;
        display: flex;
        flex-direction: column;
    `;

    // Create header with close button
    const header = document.createElement('div');
    header.style.cssText = `
        padding: 15px 20px;
        border-bottom: 1px solid #ddd;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #f8f9fa;
        border-radius: 10px 10px 0 0;
    `;
    header.innerHTML = `
        <h3 style="margin: 0; color: #333;">📖 Study Notes - ${selectedSubject}</h3>
        <div style="display: flex; gap: 10px;">
            <button onclick="downloadNote('${url}', '${filename}')"
                    style="background: #28a745; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
                ⬇️ Download
            </button>
            <button onclick="document.body.removeChild(this.closest('.modal-overlay'))"
                    style="background: #dc3545; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer;">
                ✕ Close
            </button>
        </div>
    `;

    // Create PDF container
    const pdfContainer = document.createElement('div');
    pdfContainer.style.cssText = `
        flex: 1;
        padding: 0;
        overflow: hidden;
    `;

    // Create iframe for PDF
    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.style.cssText = `
        width: 100%;
        height: 100%;
        border: none;
        border-radius: 0 0 10px 10px;
    `;

    // Assemble modal
    modalContent.appendChild(header);
    modalContent.appendChild(pdfContainer);
    pdfContainer.appendChild(iframe);
    modal.appendChild(modalContent);
    modal.className = 'modal-overlay';

    // Add click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });

    document.body.appendChild(modal);
}

function downloadNote(url, filename) {
    if (url === 'sample') {
        alert('This is a sample note. Real notes will be available once uploaded by the instructor.');
        return;
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = filename || 'note.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}