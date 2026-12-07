import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../core/constants/app_colors.dart';
import '../../shared/widgets/particle_field.dart';
import '../sections/hero_section.dart';
import '../sections/story_section.dart';
import '../sections/countdown_section.dart';
import '../sections/events_section.dart';
import '../sections/invitation_section.dart';
import '../sections/location_section.dart';
import '../sections/gallery_section.dart';
import '../sections/family_section.dart';
import '../sections/blessings_section.dart';
import '../sections/guestbook_section.dart';
import '../sections/rsvp_section.dart';
import '../sections/footer_section.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final _scrollController = ScrollController();
  final _showFab = false.obs;

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(() {
      _showFab.value = _scrollController.offset > 400;
    });
  }

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bgPrimary,
      body: Stack(
        children: [
          Container(
            decoration: const BoxDecoration(gradient: AppColors.bgGradient),
          ),

          const Positioned.fill(
            child: ParticleField(count: 100, opacity: 0.5),
          ),

          CustomScrollView(
            controller: _scrollController,
            slivers: [
              SliverToBoxAdapter(child: _buildNavBar(context)),
              const SliverToBoxAdapter(child: HeroSection()),
              const SliverToBoxAdapter(child: StorySection()),
              const SliverToBoxAdapter(child: CountdownSection()),
              const SliverToBoxAdapter(child: EventsSection()),
              const SliverToBoxAdapter(child: InvitationSection()),
              const SliverToBoxAdapter(child: LocationSection()),
              const SliverToBoxAdapter(child: GallerySection()),
              const SliverToBoxAdapter(child: FamilySection()),
              const SliverToBoxAdapter(child: BlessingsSection()),
              const SliverToBoxAdapter(child: GuestbookSection()),
              const SliverToBoxAdapter(child: RsvpSection()),
              const SliverToBoxAdapter(child: FooterSection()),
            ],
          ),

          Positioned(
            top: 0,
            left: 0,
            right: 0,
            child: IgnorePointer(
              child: Container(
                height: 1,
                color: AppColors.gold.withValues(alpha: 0.08),
              ),
            ),
          ),

          Positioned(
            bottom: 20,
            right: 20,
            child: Obx(() => AnimatedOpacity(
              opacity: _showFab.value ? 1.0 : 0.0,
              duration: 300.ms,
              child: GestureDetector(
                onTap: () => _scrollController.animateTo(
                  0,
                  duration: 800.ms,
                  curve: Curves.easeInOut,
                ),
                child: Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: const LinearGradient(
                      colors: [AppColors.goldDark, AppColors.gold],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: AppColors.gold.withValues(alpha: 0.4),
                        blurRadius: 16,
                        offset: const Offset(0, 6),
                      ),
                    ],
                  ),
                  child: const Icon(Icons.keyboard_arrow_up,
                      color: Color(0xFF1a0e03), size: 22),
                ),
              ),
            )),
          ),
        ],
      ),
    );
  }

  Widget _buildNavBar(BuildContext context) {
    return Container(
      height: 64,
      decoration: BoxDecoration(
        color: AppColors.bgPrimary.withValues(alpha: 0.92),
        border: Border(
          bottom: BorderSide(
            color: AppColors.gold.withValues(alpha: 0.15),
            width: 1,
          ),
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.gold.withValues(alpha: 0.06),
            blurRadius: 20,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: Row(
        children: [
          Text('ੴ',
              style: TextStyle(
                fontFamily: 'NotoSerifGurmukhi',
                fontSize: 22,
                color: AppColors.gold,
                shadows: [
                  Shadow(
                    color: AppColors.gold.withValues(alpha: 0.4),
                    blurRadius: 12,
                  ),
                ],
              )),
          const SizedBox(width: 10),
          Text(
            'S ♡ H',
            style: TextStyle(
              fontFamily: 'GreatVibes',
              fontSize: 20,
              color: AppColors.goldDark,
              letterSpacing: 1,
            ),
          ),
          const Spacer(),
          if (MediaQuery.of(context).size.width > 900)
            ...[
              for (final (label, _) in [
                ('Story', '#story'),
                ('Events', '#events'),
                ('Gallery', '#gallery'),
                ('Blessings', '#blessings'),
              ])
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  child: Text(
                    label,
                    style: TextStyle(
                      fontFamily: 'DMSans',
                      fontSize: 11,
                      fontWeight: FontWeight.w500,
                      letterSpacing: 1.6,
                      color: AppColors.textGold,
                    ),
                  ),
                ),
              const SizedBox(width: 12),
            ],
          GestureDetector(
            onTap: () {},
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [AppColors.goldDark, AppColors.gold],
                ),
                borderRadius: BorderRadius.circular(100),
                boxShadow: [
                  BoxShadow(
                    color: AppColors.gold.withValues(alpha: 0.35),
                    blurRadius: 12,
                    offset: const Offset(0, 4),
                  ),
                ],
              ),
              child: const Text(
                'RSVP',
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  letterSpacing: 1.8,
                  color: Color(0xFF1a0e03),
                ),
              ),
            ),
          ),
        ],
      ),
    ).animate().fadeIn(duration: 600.ms).slideY(begin: -1, end: 0);
  }
}
