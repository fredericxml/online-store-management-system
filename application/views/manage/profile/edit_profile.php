<form action="" method="POST">
  <?= csrf_field(); ?>
	<input type="hidden" name="id" value="<?= html_escape($admin['id']); ?>">


	<div class="form-group row">
		<div class="col">
			<label for="picture" class="font-italic">Profile Picture</label>
			<button type="button" class="btn btn-outline-success ml-5" data-toggle="modal" data-target="#changePicture">
        Edit
      </button>
		</div>
	</div>

	<div class="form-group row mt-4">
		<div class="col">
			<label for="full-name" class="font-italic">Full Name</label>
			<input type="text" class="form-control" id="full-name" value="<?= html_escape($admin['name']); ?>" name="name">
		</div>
	</div>

	<div class="form-group row mt-4">
		<div class="col">
			<label for="username" class="font-italic">Username</label>
			<input type="text" class="form-control" id="username" value="<?= html_escape($admin['username']); ?>" name="username">
		</div>
	</div>

	<div class="form-group row mt-4">
		<div class="col">
			<label for="description" class="font-italic">Description</label>
			<textarea class="form-control" id="description" name="description" rows="5"><?= html_escape($admin['description']); ?></textarea>
		</div>
	</div>

	<table class="table text-center mt-5">
    <thead>
      <tr>  <th scope="col" colspan="2">Actions</th>  </tr>
    </thead>
    <tbody>
      <tr>
      	<td class="w-50">Add</td>
      	<td><?= html_escape($admin['addition']); ?></td>
      </tr>
      <tr>
      	<td class="w-50">Edit</td>
      	<td><?= html_escape($admin['edit']); ?></td>
      </tr>
      <tr>
      	<td class="w-50">Delete</td>
      	<td><?= html_escape($admin['deletion']); ?></td>
      </tr>
    </tbody>
  </table>

	<button type="submit" class="btn btn-dark float-right mt-3">Update</button>
</form>



<!-- Modal -->
<div class="modal fade" id="changePicture" tabindex="-1" role="dialog" aria-labelledby="changePictureTitle" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="changePictureTitle"><?= html_escape($admin['name']); ?></h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <form action="<?= base_url(); ?>manage/editProfilePicture" method="POST" enctype="multipart/form-data">
          <?= csrf_field(); ?>
          <input type="hidden" name="id" value="<?= html_escape($admin['id']); ?>">

  
          <div class="col-md-8 offset-md-2">
            <img src="<?= base_url(); ?>public/img/profile_picture/<?= html_escape($admin['picture']); ?>" class="w-100" alt="<?= html_escape($admin['name']); ?>">
          </div>

          <div class="col-md-10 offset-md-1 mt-4">
            <div class="input-group">
              <div class="custom-file">
                <input type="file" class="custom-file-input" id="picture" aria-describedby="picture" name="newPicture">
                <label class="custom-file-label overflow-hidden" for="picture">Choose files</label>
              </div>
            </div>
            <button type="submit" class="btn btn-dark float-right my-5">Save changes</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>