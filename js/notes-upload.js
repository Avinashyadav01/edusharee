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

    // Show a message that PDF is opening
    const messageCard = document.createElement('div');
    messageCard.className = 'note-card';
    messageCard.style.cssText = 'text-align: center; padding: 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;';
    messageCard.innerHTML = `
        <div style="font-size: 48px; margin-bottom: 20px;">📄</div>
        <h3 style="margin: 0 0 10px 0; color: white;">PDF Viewer</h3>
        <p style="margin: 0; color: rgba(255,255,255,0.9);">PDF is opening in popup...</p>
    `;
    notesContent.appendChild(messageCard);

    // Open PDF in popup with PDF viewer and download button
    openPDFPopup('/uploads/' + filename, filename);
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
    console.log('DEBUG: openPDFPopup called with:', url, filename);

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
        padding: 10px;
    `;

    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 10px;
        width: 100%;
        height: 100%;
        max-width: 1000px;
        max-height: 95vh;
        position: relative;
        display: flex;
        flex-direction: column;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;

    // Create header with close button
    const header = document.createElement('div');
    header.style.cssText = `
        padding: 12px 15px;
        border-bottom: 1px solid #ddd;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #f8f9fa;
        border-radius: 10px 10px 0 0;
        flex-shrink: 0;
    `;

    // Mobile-responsive header
    const isSmallScreen = window.innerWidth <= 768;
    const subjectName = typeof selectedSubject !== 'undefined' ? selectedSubject : 'Study Notes';
    header.innerHTML = `
        <h3 style="margin: 0; color: #333; font-size: ${isSmallScreen ? '14px' : '18px'}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: ${isSmallScreen ? '150px' : 'none'};">
            📖 ${isSmallScreen ? subjectName.substring(0, 15) + (subjectName.length > 15 ? '...' : '') : 'Study Notes - ' + subjectName}
        </h3>
        <div style="display: flex; gap: ${isSmallScreen ? '5px' : '10px'};">
            <button onclick="downloadNote('${url}', '${filename}')"
                    style="background: #28a745; color: white; border: none; padding: ${isSmallScreen ? '6px 10px' : '8px 15px'}; border-radius: 5px; cursor: pointer; font-size: ${isSmallScreen ? '12px' : '14px'};">
                ⬇️ ${isSmallScreen ? '' : 'Download'}
            </button>
            <button onclick="closePDFPopup()"
                    style="background: #dc3545; color: white; border: none; padding: ${isSmallScreen ? '6px 10px' : '8px 12px'}; border-radius: 5px; cursor: pointer; font-size: ${isSmallScreen ? '12px' : '14px'};">
                ✕ ${isSmallScreen ? '' : 'Close'}
            </button>
        </div>
    `;

    // Create PDF container
    const pdfContainer = document.createElement('div');
    pdfContainer.style.cssText = `
        flex: 1;
        padding: 0;
        overflow: auto;
        position: relative;
        background: #525252;
    `;

    // Try multiple methods for PDF viewing
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    console.log('DEBUG: Is mobile device:', isMobileDevice);

    if (isMobileDevice && typeof pdfjsLib !== 'undefined') {
        // For mobile: Use PDF.js to render PDF without "Open" button
        pdfContainer.innerHTML = '<div style="text-align: center; padding: 20px; color: white;">Loading PDF...</div>';

        const loadingTask = pdfjsLib.getDocument(url);
        loadingTask.promise.then(function(pdf) {
            console.log('PDF loaded, total pages:', pdf.numPages);

            // Clear loading message
            pdfContainer.innerHTML = '';

            // Render all pages
            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                pdf.getPage(pageNum).then(function(page) {
                    const scale = 1.5;
                    const viewport = page.getViewport({ scale: scale });

                    // Create canvas for this page
                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;
                    canvas.style.cssText = 'width: 100%; margin-bottom: 10px; display: block;';

                    // Render PDF page into canvas
                    const renderContext = {
                        canvasContext: context,
                        viewport: viewport
                    };

                    page.render(renderContext).promise.then(function() {
                        console.log('Page', pageNum, 'rendered');
                    });

                    pdfContainer.appendChild(canvas);
                });
            }
        }).catch(function(error) {
            console.error('Error loading PDF:', error);
            pdfContainer.innerHTML = '<div style="text-align: center; padding: 20px; color: white;">Error loading PDF. Please try downloading instead.</div>';
        });
    } else {
        // For desktop: Use iframe
        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.setAttribute('allowfullscreen', 'true');
        iframe.setAttribute('type', 'application/pdf');
        iframe.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 0 0 10px 10px;
        `;
        pdfContainer.appendChild(iframe);
    }

    // Assemble modal
    modalContent.appendChild(header);
    modalContent.appendChild(pdfContainer);
    modal.appendChild(modalContent);
    modal.className = 'modal-overlay pdf-popup-modal';
    modal.id = 'activePDFPopup';

    // Add click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePDFPopup();
        }
    });

    // Push a history state for the popup (for back button support)
    history.pushState({ popup: 'pdf' }, '', '');

    // Add popstate listener to handle back button
    const backHandler = function(event) {
        if (document.getElementById('activePDFPopup')) {
            event.preventDefault();
            closePDFPopup();
            window.removeEventListener('popstate', backHandler);
        }
    };
    window.addEventListener('popstate', backHandler);

    // Store the handler reference on the modal element for cleanup
    modal._backHandler = backHandler;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Helper function to close PDF popup
function closePDFPopup() {
    const modal = document.getElementById('activePDFPopup');
    if (modal) {
        // Remove back button handler if exists
        if (modal._backHandler) {
            window.removeEventListener('popstate', modal._backHandler);
        }
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto'; // Restore scrolling

        // Clear the notes content area to go back to unit selection
        const notesContent = document.getElementById('notes-content');
        if (notesContent) {
            notesContent.innerHTML = '';
        }

        // Hide notes display and show unit selection again
        const notesDisplay = document.getElementById('notes-display');
        if (notesDisplay) {
            notesDisplay.style.display = 'none';
        }

        // Show the unit selection again
        const unitSelection = document.getElementById('unit-selection');
        if (unitSelection) {
            unitSelection.style.display = 'block';
        }
    }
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