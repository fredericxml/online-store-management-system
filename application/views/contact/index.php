<div class="row justify-content-center">
	<div class="card col-lg-6">
	  <img class="w-50 mt-3 ml-25" src="<?= base_url(); ?>public/img/<?= html_escape($contact['picture']); ?>" class="card-img-top" alt="<?= html_escape($this->config->item('shop_name')); ?>">
	  <div class="card-body">
	    <h5 class="card-title text-center"><?= html_escape($contact['title']); ?></h5>
	    <h6 class="card-subtitle mb-2 text-muted text-center"><?= html_escape($contact['subtitle']); ?></h6>

	    <div class="multi-line mb-3"><?= html_escape($contact['description']); ?></div>
	  </div>
	</div>
</div>