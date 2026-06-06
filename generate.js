const fs = require('fs');

const talksData = [
  {
    title: "The Future of Generative AI in Development",
    speakers: ["Dr. Aris Thorne", "Sarah Chen"],
    categories: ["AI", "Innovation"],
    description: "Explore how LLMs are reshaping the software development lifecycle, from automated testing to intelligent code generation."
  },
  {
    title: "Scaling Microservices with Rust",
    speakers: ["Marcus Vane"],
    categories: ["Backend", "Rust"],
    description: "A deep dive into building memory-safe, high-performance microservices using the Rust ecosystem and Actix-web."
  },
  {
    title: "Modern Frontend: Beyond React",
    speakers: ["Elena Rodriguez", "James Wilson"],
    categories: ["Frontend", "Web"],
    description: "An overview of emerging frontend patterns, including signals, server components, and why we might be moving past traditional SPA frameworks."
  },
  {
    title: "Cloud-Native Security: A Zero-Trust Approach",
    speakers: ["Kevin O'Shea"],
    categories: ["Security", "Cloud"],
    description: "Learn how to implement zero-trust architectures in Kubernetes environments to protect your workloads from modern threats."
  },
  {
    title: "Mastering DevOps with Platform Engineering",
    speakers: ["Linda Gupta"],
    categories: ["DevOps", "Infrastructure"],
    description: "Moving from manual CI/CD to internal developer platforms. How to empower developers while maintaining governance."
  },
  {
    title: "Data Streaming at Scale with Apache Kafka",
    speakers: ["Sam Rivet", "Nina Rossi"],
    categories: ["Data", "Real-time"],
    description: "Strategies for processing millions of events per second and maintaining consistency in distributed event-driven systems."
  }
];

const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechTalks 2026 | Conference Schedule</title>
    <style>
        :root {
            --primary: #2563eb;
            --bg: #f8fafc;
            --text: #1e293b;
            --card-bg: #ffffff;
            --border: #e2e8f0;
            --accent: #64748b;
        }

        body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.6;
            margin: 0;
            padding: 0;
        }

        header {
            background-color: var(--card-bg);
            border-bottom: 1px solid var(--border);
            padding: 2rem 1rem;
            text-align: center;
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem 1rem;
        }

        h1 {
            margin: 0;
            color: var(--primary);
            font-size: 2.5rem;
        }

        .search-container {
            margin-top: 1.5rem;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
        }

        input[type="text"] {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 2px solid var(--border);
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.2s;
            box-sizing: border-box;
        }

        input[type="text"]:focus {
            outline: none;
            border-color: var(--primary);
        }

        .schedule {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .item {
            background: var(--card-bg);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            transition: transform 0.2s;
        }

        .item.lunch {
            background: #f1f5f9;
            border-style: dashed;
            text-align: center;
            padding: 1rem;
        }

        .time {
            font-weight: bold;
            color: var(--primary);
            font-size: 1.1rem;
            margin-bottom: 0.5rem;
            display: block;
        }

        .title {
            font-size: 1.4rem;
            margin: 0 0 0.5rem 0;
            font-weight: 700;
        }

        .speakers {
            color: var(--accent);
            font-weight: 500;
            margin-bottom: 1rem;
        }

        .description {
            font-size: 1rem;
            margin-bottom: 1rem;
        }

        .categories {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }

        .tag {
            background: #eff6ff;
            color: var(--primary);
            padding: 0.25rem 0.75rem;
            border-radius: 999px;
            font-size: 0.85rem;
            font-weight: 600;
        }

        .no-results {
            text-align: center;
            padding: 3rem;
            color: var(--accent);
            font-size: 1.2rem;
            display: none;
        }

        @media (max-width: 600px) {
            h1 { font-size: 1.8rem; }
            .item { padding: 1rem; }
        }
    </style>
</head>
<body>

<header>
    <h1>TechTalks 2026</h1>
    <p>June 6, 2026 | 10:00 AM - 5:40 PM</p>
    <div class="search-container">
        <input type="text" id="searchInput" placeholder="Search by category (e.g. AI, Cloud, Rust)...">
    </div>
</header>

<div class="container">
    <div id="scheduleContainer" class="schedule">
        <!-- Content will be injected here -->
    </div>
    <div id="noResults" class="no-results">
        No talks found for that category.
    </div>
</div>

<script>
    const talks = REPLACE_WITH_DATA;

    function formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours > 12 ? hours - 12 : hours;
        const displayMins = mins.toString().padStart(2, '0');
        const finalHours = displayHours === 0 ? 12 : displayHours;
        return finalHours + ":" + displayMins + " " + period;
    }

    function renderSchedule(filter = '') {
        const container = document.getElementById('scheduleContainer');
        const noResults = document.getElementById('noResults');
        container.innerHTML = '';
        
        let currentMinutes = 10 * 60; // 10:00 AM
        let visibleCount = 0;

        talks.forEach((talk, index) => {
            const matches = talk.categories.some(cat => 
                cat.toLowerCase().indexOf(filter.toLowerCase()) !== -1
            );

            const startTime = formatTime(currentMinutes);
            const endTime = formatTime(currentMinutes + 60);
            
            if (matches) {
                visibleCount++;
                const card = document.createElement('div');
                card.className = 'item';
                card.innerHTML = '<span class="time">' + startTime + ' - ' + endTime + '</span>' +
                    '<h2 class="title">' + talk.title + '</h2>' +
                    '<div class="speakers">🎤 ' + talk.speakers.join(', ') + '</div>' +
                    '<p class="description">' + talk.description + '</p>' +
                    '<div class="categories">' +
                        talk.categories.map(function(cat) { return '<span class="tag">' + cat + '</span>'; }).join('') +
                    '</div>';
                container.appendChild(card);
            }

            // Move time forward (60 min talk + 10 min transition)
            currentMinutes += 70;

            // Add lunch after talk 3
            if (index === 2) {
                const lunchStart = formatTime(currentMinutes - 10);
                const lunchEnd = formatTime(currentMinutes + 50);
                
                const lunchDiv = document.createElement('div');
                lunchDiv.className = 'item lunch';
                lunchDiv.innerHTML = '<strong>🍱 Lunch Break</strong><br>' + lunchStart + ' - ' + lunchEnd;
                container.appendChild(lunchDiv);
                
                currentMinutes += 50; 
            }
        });

        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    document.getElementById('searchInput').addEventListener('input', function(e) {
        renderSchedule(e.target.value);
    });

    renderSchedule();
</script>

</body>
</html>
`;

const finalHtml = htmlTemplate.replace('REPLACE_WITH_DATA', JSON.stringify(talksData));
fs.writeFileSync('index.html', finalHtml);
console.log('Successfully generated index.html');
