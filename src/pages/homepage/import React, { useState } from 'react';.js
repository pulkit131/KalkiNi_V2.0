import React, { useState } from 'react';
import './FAQPage.css';
import Spline from '@splinetool/react-spline';
import QR from "../assets/qr-code.jpg"

const FAQPage = () => {
	const GeneralFAQ = [
		{
			id: 1,
			toggle: false,
			question: 'How does the AI detect violence in surveillance footage?',
			answer:
				'Our system uses advanced deep learning models to analyse patterns and behaviours in video footage. Can identify potential violent and malignant activities.',
		},
		{
			id: 2,
			toggle: false,
			question: "How does the system notify us of potential violence?",
			answer:
				'When the system detects possible violent behaviour, it flags the specific slice of footage and sends an instant alert to an assigned operator for review.',
		},
		{
			id: 3,
			toggle: false,
			question:
				"Can the system integrate with my existing CCTV setup?",
			answer:
				'Yes, our AI solution is designed to work with most existing CCTV systems, transforming them into smart surveillance setups without the need for extensive hardware upgrades.',
		},
		{
			id: 4,
			toggle: false,
			question:
				"How accurate is the detection?",
			answer:
				'The system achieves up to 92% accuracy in detecting violent activities, ensuring minimal false positives and highly reliable alerts.',
		},
		{
			id: 5,
			toggle: false,
			question: "What kind of footage is flagged for review?",
			answer:
				'Only video segments where the AI detects potential violence are flagged, allowing your security team to focus on relevant footage and reduce manual monitoring time.',
		},
		{
			id: 6,
			toggle: false,
			question: 'Is the system capable of 24/7 monitoring?',
			answer:
				'Yes, our AI surveillance solution provides continuous monitoring and detection around the clock, ensuring real-time threat detection and alerts.',
		},
	];

	const FAQ2 = [
		{
			id: 1,
			toggle: false,
			question: 'Is it a one-time payment?',
			answer:
				'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officiis libero eveniet deleniti, consequatur ut maiores. Autem vel impedit praesentium porro aspernatur dicta iure nisi nobis. Vel aliquid tempora iste autem.',
		},
		{
			id: 2,
			toggle: false,
			question: 'How does billing works?',
			answer:
				'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officiis libero eveniet deleniti, consequatur ut maiores. Autem vel impedit praesentium porro aspernatur dicta iure nisi nobis. Vel aliquid tempora iste autem.',
		},
	];

	const [genFAQ, setGenFAQ] = useState(GeneralFAQ);
	const [Faq2, setFaq2] = useState(FAQ2);
	const handleToggle = (id) => {
		setGenFAQ((prevFaqs) =>
			prevFaqs.map((faq) =>
				faq.id === id
					? {
							...faq,
							toggle: !faq.toggle,
					  }
					: faq
			)
		);
	};
	const handleToggle2 = (id) => {
		setFaq2((prevFaqs2) =>
			prevFaqs2.map((faq) =>
				faq.id === id
					? {
							...faq,
							toggle: !faq.toggle,
					  }
					: faq
			)
		);
	};

	return (
		<div className="faq-page">
			<div className="head">
				<div>
				<p id="support">Customer Support</p>
				<h1>
					Top questions about <span id="title">KalkiNI</span>
				</h1>
				<input type="text" placeholder="Search" />
				</div>

				<div className='text1'>
				<h1 className="right-aligned-text2">
					Scan <span id="title">Here → </span>
				</h1>
				<p className="right-aligned-text">
				Save 100s of man hours monitoring and detect crucial events. 
					<br /> Detect events. Every day. Automatically.
				</p>
				</div>

				<div>
				<img className="qr" src={QR}/>
				</div>
			</div>

			<div className="faq-section">
				<div className="faq-div1">
					<h2>General FAQs</h2>
					<p>
						Everything you need to know about the product and how it works.
						Can&apos;t find an answer? Please chat to our friendly team.
					</p>
					<Spline
						className="spline"
						scene="https://prod.spline.design/OBVLAn96eBOxt-5J/scene.splinecode"
					/>
				</div>
				<div className="faq-list">
					{genFAQ.map((q) => (
						<div className="faq-item" key={q.id}>
							<div className="faq-question">
								<h3>{q.question}</h3>
								<span className="toggle" onClick={() => handleToggle(q.id)}>
									{q.toggle ? '-' : '+'}
								</span>
							</div>
							{q.toggle && <p className="answer">{q.answer}</p>}
						</div>
					))}
				</div>
			</div>
			{/* <hr className='hr'/>     */}
			<div className="faq-section">
				<div className="faq-div1">
					<h2>Billing FAQs</h2>
					<p>
						Everything you need to know about the billing and invoices.
						Can&apos;t find an answer? Please chat to our friendly team.
					</p>
				</div>
				<div className="faq-list">
					{Faq2.map((q) => (
						<div className="faq-item" key={q.id}>
							<div className="faq-question">
								<h3>{q.question}</h3>
								<span className="toggle" onClick={() => handleToggle2(q.id)}>
									{q.toggle ? '-' : '+'}
								</span>
							</div>
							{q.toggle && <p className="answer">{q.answer}</p>}
						</div>
					))}
				</div>
			</div>

			<div className="foot">
				<h2>Still have questions?</h2>
				<div className="button-group">
					<input type="text" placeholder="Send a Question" />
					<button className="button button-primary">Send</button>
				</div>
			</div>
		</div>
	);
};

export default FAQPage;