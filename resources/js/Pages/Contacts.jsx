import React from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

export default function Contacts() {
  return (
    <MainLayout>
      <Head title="Contact Us | Online Learning Platform" />
      <>
<section className="banner-area">
		<div className="container">
			<div className="row justify-content-center align-items-center">
				<div className="col-lg-12 banner-right">
					<h1 className="text-white">
						Contacts
					</h1>
					<p className="mx-auto text-white  mt-20 mb-40">
						In the history of modern astronomy, there is probably no one greater leap forward than the building.
					</p>
					<div className="link-nav">
						<span className="box">
							<a href="/">Home </a>
							<i className="lnr lnr-arrow-right"></i>
							<a href="/contact">Contacts</a>
						</span>
					</div>
				</div>
			</div>
		</div>
	</section>
	

	
	<section className="contact-page-area section-gap">
		<div className="container">
			<div className="row">
				<div className="map-wrap"  id="map"></div>
				<div className="col-lg-4 d-flex flex-column address-wrap">
					<div className="single-contact-address d-flex flex-row">
						<div className="icon">
							<span className="lnr lnr-home"></span>
						</div>
						<div className="contact-details">
							<h5>Binghamton, New York</h5>
							<p>
								4343 Hinkle Deegan Lake Road
							</p>
						</div>
					</div>
					<div className="single-contact-address d-flex flex-row">
						<div className="icon">
							<span className="lnr lnr-phone-handset"></span>
						</div>
						<div className="contact-details">
							<h5>00 (958) 9865 562</h5>
							<p>Mon to Fri 9am to 6 pm</p>
						</div>
					</div>
					<div className="single-contact-address d-flex flex-row">
						<div className="icon">
							<span className="lnr lnr-envelope"></span>
						</div>
						<div className="contact-details">
							<h5>support@colorlib.com</h5>
							<p>Send us your query anytime!</p>
						</div>
					</div>
				</div>
				<div className="col-lg-8">
					<form className="form-area contact-form text-right" id="myForm" action="mail.php" method="post">
						<div className="row">
							<div className="col-lg-6 form-group">
								<input name="name" placeholder="Enter your name"  
								 className="common-input mb-20 form-control" required="" type="text" />

								<input name="email" placeholder="Enter email address" pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,63}$"
								   className="common-input mb-20 form-control"
								 required="" type="email" />

								<input name="subject" placeholder="Enter subject"  
								 className="common-input mb-20 form-control" required="" type="text" />
							</div>
							<div className="col-lg-6 form-group">
								<textarea className="common-textarea form-control" name="message" placeholder="Enter Messege" 
								  required=""></textarea>
							</div>
							<div className="col-lg-12">
								<div className="alert-msg" ></div>
								<button className="btn" >Send Message</button>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	</section>
      </>
    </MainLayout>
  );
}
