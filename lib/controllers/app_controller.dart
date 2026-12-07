import 'package:get/get.dart';

/// Root controller — manages loader completion and global app state.
class AppController extends GetxController {
  final isLoaded        = false.obs;
  final isMusicPlaying  = false.obs;
  final adminAuthed     = false.obs;

  void completeLoader() => isLoaded.value = true;

  void toggleMusic() => isMusicPlaying.toggle();

  void authAdmin(String password, String correct) {
    if (password == correct) adminAuthed.value = true;
  }
}
