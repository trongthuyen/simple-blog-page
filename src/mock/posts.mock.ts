export const SAMPLE_POSTS = [
  {
    id: 'sample-post-001',
    createdAt: new Date().toDateString(),
    updatedAt: new Date().toDateString(),
    title: 'Modern Reading Experience: Design, Format, and Flow',
    category: 'News',
    author: 'Reader Studio',
    image: '/assets/reading-sample.jpg',
    snippet:
      'A compact sample article showing headings, lists, quotes, code, tables, images, and linked content for a polished blog-reader layout.',
    content: `
      <h1>Modern Reading Experience</h1>
      <p>The best reading layout combines clear structure with engaging visual anchors. This sample article demonstrates how text, media, and formatting work together.</p>
      <h2>Why structure matters</h2>
      <p>A well-formatted story keeps the reader anchored. Use <strong>strong emphasis</strong> for key ideas and <em>italics</em> for nuance.</p>
      <h3>Key benefits</h3>
      <ul>
        <li>Readable headings</li>
        <li>Visual separation with paragraphs and blocks</li>
        <li>Code examples and tables for clarity</li>
      </ul>
      <h4>Section with linked resources</h4>
      <p>For more details, visit <a href="https://example.com" target="_blank" rel="noreferrer">Example Reader Guidelines</a>.</p>
      <h5>Technical example</h5>
      <pre><code>const readTime = estimateReadingTime(htmlContent);</code></pre>
      <h6>Quote for emphasis</h6>
      <blockquote>Great content is not just written; it is designed for the way people read.</blockquote>
      <p>Supporting multimedia content makes the page feel richer. The sample below uses an inline image:</p>
      <img src="/assets/reading-illustration.jpg" alt="Reading illustration" />
      <p>Data presentation is simplified with tables:</p>
      <table>
        <thead>
          <tr>
            <th>Element</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Heading</td>
            <td>Establishes hierarchy</td>
          </tr>
          <tr>
            <td>Paragraph</td>
            <td>Delivers the main narrative</td>
          </tr>
        </tbody>
      </table>
      <p>Finally, an ordered list can map steps or reading flow:</p>
      <ol>
        <li>Scan the title and subheadings</li>
        <li>Read the first paragraph</li>
        <li>Use visuals as checkpoints</li>
      </ol>
      <p>That completes the sample content structure for a blog-reader page.</p>
    `,
  },
];
