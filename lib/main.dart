import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/cupertino.dart' show CupertinoPageTransitionsBuilder;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';

import 'controllers/app_controller.dart';
import 'controllers/blessings_controller.dart';
import 'controllers/countdown_controller.dart';
import 'controllers/guestbook_controller.dart';
import 'controllers/rsvp_controller.dart';
import 'core/constants/app_colors.dart';
import 'features/admin/admin_screen.dart';
import 'features/home/home_screen.dart';
import 'features/loader/loader_screen.dart';
import 'firebase_options.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  try {
    await Firebase.initializeApp(
      options: DefaultFirebaseOptions.currentPlatform,
    );
  } catch (_) {}

  SystemChrome.setSystemUIOverlayStyle(const SystemUiOverlayStyle(
    statusBarColor: Colors.transparent,
    statusBarBrightness: Brightness.light,
    statusBarIconBrightness: Brightness.dark,
  ));

  Get.put(AppController());
  Get.put(CountdownController());
  Get.put(GuestbookController());
  Get.put(RsvpController());
  Get.put(BlessingsController());

  runApp(const WeddingApp());
}

class WeddingApp extends StatelessWidget {
  const WeddingApp({super.key});

  @override
  Widget build(BuildContext context) {
    return GetMaterialApp(
      title: 'Simran ♡ Harman — 25 January 2027',
      debugShowCheckedModeBanner: false,
      theme: _buildTheme(),
      initialRoute: '/',
      getPages: [
        GetPage(name: '/',      page: () => const _Root()),
        GetPage(name: '/home',  page: () => const HomeScreen()),
        GetPage(name: '/admin', page: () => const AdminScreen()),
      ],
    );
  }

  ThemeData _buildTheme() => ThemeData(
    useMaterial3: true,
    scaffoldBackgroundColor: AppColors.bgPrimary,
    colorScheme: const ColorScheme.light(
      primary:   AppColors.gold,
      secondary: AppColors.roseGold,
      surface:   AppColors.bgPrimary,
      onSurface: AppColors.textPrimary,
    ),
    fontFamily: 'DM Sans',
    textTheme: const TextTheme(
      bodyMedium: TextStyle(color: AppColors.textSecondary),
    ),
    pageTransitionsTheme: const _WeddingPageTransitionsTheme(),
  );
}

class _WeddingPageTransitionsTheme extends PageTransitionsTheme {
  const _WeddingPageTransitionsTheme();

  @override
  Map<TargetPlatform, PageTransitionsBuilder> get builders => const {
        TargetPlatform.android: FadeUpwardsPageTransitionsBuilder(),
        TargetPlatform.iOS: CupertinoPageTransitionsBuilder(),
        TargetPlatform.linux: FadeUpwardsPageTransitionsBuilder(),
        TargetPlatform.macOS: CupertinoPageTransitionsBuilder(),
        TargetPlatform.windows: FadeUpwardsPageTransitionsBuilder(),
      };
}

class _Root extends StatelessWidget {
  const _Root();

  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<AppController>();

    return Obx(() {
      if (ctrl.isLoaded.value) {
        return const HomeScreen();
      }
      return Stack(
        children: [
          const HomeScreen(),
          const LoaderScreen(),
        ],
      );
    });
  }
}
