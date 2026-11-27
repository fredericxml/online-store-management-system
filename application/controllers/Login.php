<?php 

class Login extends MY_Controller {
	public function __construct() {
		parent::__construct();
	}

	/**
	 * # 1
	 * Index Page for this controller.
	 * Login page for admin.
	 * 
	 * @link Login (model) # 1
	 */
	public function index() {
		if ($this->session->userdata('admin') === TRUE) {
			redirect('manage');
		}
		$data['title'] = 'Log In';
		
		if ($this->input->post()) {
	    $this->Login_model->login();
		}

		$this->load->view('templates/header', $data);
		$this->load->view('login/index');
		$this->load->view('templates/footer');
	}

	/**
	 * # 2
	 * Clear session and cookie (logout).
	 */
	public function logout() {
		$this->requirePost();
		$this->Login_model->logout();
		redirect('login');
	}
}