import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../controllers/guestbook_controller.dart';
import '../../controllers/rsvp_controller.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/glass_card.dart';
import '../../shared/widgets/luxury_button.dart';

class AdminScreen extends StatefulWidget {
  const AdminScreen({super.key});

  @override
  State<AdminScreen> createState() => _AdminScreenState();
}

class _AdminScreenState extends State<AdminScreen> {
  final _pwCtrl = TextEditingController();
  bool _authed = false;
  bool _showError = false;
  int _tab = 0; // 0 = RSVP, 1 = Guestbook

  @override
  void dispose() {
    _pwCtrl.dispose();
    super.dispose();
  }

  void _tryLogin() {
    if (_pwCtrl.text.trim() == WeddingConfig.adminPassword) {
      setState(() { _authed = true; _showError = false; });
      Get.find<RsvpController>().fetchAll();
    } else {
      setState(() => _showError = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bgPrimary,
      appBar: AppBar(
        backgroundColor: AppColors.bgPrimary,
        elevation: 0,
        leading: IconButton(
          icon: Icon(Icons.arrow_back, color: AppColors.gold),
          onPressed: () => Get.back(),
        ),
        title: Row(
          children: [
            ShaderMask(
              shaderCallback: (b) => AppColors.goldGradient.createShader(b),
              child: const Text('ੴ', style: TextStyle(fontFamily: 'NotoSerifGurmukhi', fontSize: 22, color: Colors.white)),
            ),
            const SizedBox(width: 10),
            Text('Admin Panel', style: AppTextStyles.display(size: 18, color: AppColors.textPrimary)),
          ],
        ),
      ),
      body: _authed ? _buildDashboard() : _buildLogin(),
    );
  }

  Widget _buildLogin() {
    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 400),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: GlassCard(
            borderRadius: 24,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                ShaderMask(
                  shaderCallback: (b) => AppColors.goldGradient.createShader(b),
                  child: const Text('ੴ', style: TextStyle(fontFamily: 'NotoSerifGurmukhi', fontSize: 48, color: Colors.white)),
                ),
                const SizedBox(height: 8),
                Text('Admin Access', style: AppTextStyles.display(size: 22, color: AppColors.textPrimary)),
                const SizedBox(height: 4),
                Text('Enter the admin password to continue.',
                    style: AppTextStyles.body, textAlign: TextAlign.center),
                const SizedBox(height: 24),

                TextField(
                  controller: _pwCtrl,
                  obscureText: true,
                  onSubmitted: (_) => _tryLogin(),
                  style: AppTextStyles.ui(size: 14, color: AppColors.textPrimary),
                  decoration: InputDecoration(
                    hintText: 'Password',
                    hintStyle: AppTextStyles.ui(size: 14, color: AppColors.textMuted.withValues(alpha: 0.6)),
                    filled: true,
                    fillColor: AppColors.bgSecondary.withValues(alpha: 0.4),
                    errorText: _showError ? 'Incorrect password' : null,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.2)),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.2)),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.5), width: 1.5),
                    ),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                  ),
                ),

                const SizedBox(height: 20),
                LuxuryButton(
                  label: 'Login',
                  icon: Icons.lock_outline,
                  variant: LuxuryButtonVariant.gold,
                  fullWidth: true,
                  onTap: _tryLogin,
                ),
              ],
            ),
          ).animate().fadeIn().slideY(begin: 0.1, end: 0),
        ),
      ),
    );
  }

  Widget _buildDashboard() {
    final rsvpCtrl = Get.find<RsvpController>();
    final gbCtrl   = Get.find<GuestbookController>();

    return Column(
      children: [
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
          decoration: BoxDecoration(
            color: Colors.white.withValues(alpha: 0.6),
            border: Border(bottom: BorderSide(color: AppColors.gold.withValues(alpha: 0.1))),
          ),
          child: Obx(() {
            final all      = rsvpCtrl.allRsvps;
            final attending = all.where((r) => r.attending == AttendingStatus.yes).length;
            final declining = all.where((r) => r.attending == AttendingStatus.no).length;
            final totalGuests = all.fold<int>(0, (s, r) => s + r.guestCount);

            return Wrap(
              spacing: 16,
              runSpacing: 12,
              children: [
                _StatChip('Total RSVPs', '${all.length}', Icons.people_outline),
                _StatChip('Attending', '$attending', Icons.check_circle_outline),
                _StatChip('Declining', '$declining', Icons.cancel_outlined),
                _StatChip('Guest Count', '$totalGuests', Icons.groups_outlined),
                _StatChip('Messages', '${gbCtrl.entries.length}', Icons.chat_bubble_outline),
              ],
            );
          }),
        ),

        Container(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
          color: AppColors.bgPrimary.withValues(alpha: 0.9),
          child: Row(
            children: [
              _TabButton('RSVPs', 0, _tab, (i) => setState(() => _tab = i)),
              const SizedBox(width: 12),
              _TabButton('Guestbook', 1, _tab, (i) => setState(() => _tab = i)),
              const Spacer(),
              LuxuryButton(
                label: 'Refresh',
                icon: Icons.refresh,
                variant: LuxuryButtonVariant.ghost,
                small: true,
                onTap: () {
                  rsvpCtrl.fetchAll();
                  gbCtrl.fetchAll();
                },
              ),
            ],
          ),
        ),

        Expanded(
          child: _tab == 0 ? _RsvpTable() : _GuestbookGrid(),
        ),
      ],
    );
  }
}

class _StatChip extends StatelessWidget {
  const _StatChip(this.label, this.value, this.icon);
  final String label, value;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
      decoration: BoxDecoration(
        color: AppColors.bgSecondary,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: AppColors.gold),
          const SizedBox(width: 8),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(value, style: AppTextStyles.display(size: 18, weight: FontWeight.w400, color: AppColors.textPrimary)),
              Text(label, style: AppTextStyles.ui(size: 10, color: AppColors.textMuted)),
            ],
          ),
        ],
      ),
    );
  }
}

class _TabButton extends StatelessWidget {
  const _TabButton(this.label, this.index, this.current, this.onTap);
  final String label;
  final int index, current;
  final Function(int) onTap;

  @override
  Widget build(BuildContext context) {
    final selected = index == current;
    return GestureDetector(
      onTap: () => onTap(index),
      child: AnimatedContainer(
        duration: 200.ms,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: selected ? AppColors.gold : Colors.transparent,
          borderRadius: BorderRadius.circular(8),
        ),
        child: Text(
          label,
          style: AppTextStyles.ui(
            size: 13,
            weight: FontWeight.w500,
            color: selected ? const Color(0xFF1a0e03) : AppColors.textGold,
          ),
        ),
      ),
    );
  }
}

class _RsvpTable extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<RsvpController>();
    return Obx(() {
      if (ctrl.allRsvps.isEmpty) {
        return Center(child: Text('No RSVPs yet.', style: AppTextStyles.body));
      }
      return ListView.separated(
        padding: const EdgeInsets.all(16),
        itemCount: ctrl.allRsvps.length,
        separatorBuilder: (context, i) => const SizedBox(height: 8),
        itemBuilder: (_, i) {
          final r = ctrl.allRsvps[i];
          return Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.75),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: AppColors.gold.withValues(alpha: 0.15)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(r.name, style: AppTextStyles.ui(size: 14, weight: FontWeight.w600, color: AppColors.textPrimary)),
                      Text('${r.guestCount} guest(s)  ·  ${r.mealPreference}', style: AppTextStyles.body),
                    ],
                  ),
                ),
                _AttendingBadge(r.attending),
              ],
            ),
          );
        },
      );
    });
  }
}

class _AttendingBadge extends StatelessWidget {
  const _AttendingBadge(this.status);
  final AttendingStatus status;

  @override
  Widget build(BuildContext context) {
    final (label, color) = switch (status) {
      AttendingStatus.yes   => ('Attending ✓', AppColors.gold),
      AttendingStatus.no    => ('Declining ✗', AppColors.roseGold),
      AttendingStatus.maybe => ('Maybe ~',      AppColors.textMuted),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: color.withValues(alpha: 0.3)),
      ),
      child: Text(label, style: AppTextStyles.ui(size: 11, color: color, weight: FontWeight.w500)),
    );
  }
}

class _GuestbookGrid extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<GuestbookController>();
    return Obx(() {
      if (ctrl.entries.isEmpty) {
        return Center(child: Text('No guestbook entries yet.', style: AppTextStyles.body));
      }
      return GridView.builder(
        padding: const EdgeInsets.all(16),
        gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
          maxCrossAxisExtent: 300,
          childAspectRatio: 1.4,
          mainAxisSpacing: 12,
          crossAxisSpacing: 12,
        ),
        itemCount: ctrl.entries.length,
        itemBuilder: (_, i) {
          final e = ctrl.entries[i];
          return Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.75),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(e.emoji, style: const TextStyle(fontSize: 20)),
                    const SizedBox(width: 8),
                    Expanded(child: Text(e.name,
                        style: AppTextStyles.ui(size: 13, weight: FontWeight.w600, color: AppColors.textPrimary))),
                    Text(e.date, style: AppTextStyles.ui(size: 10, color: AppColors.textMuted)),
                  ],
                ),
                const SizedBox(height: 8),
                Expanded(
                  child: Text(e.message,
                      style: AppTextStyles.body,
                      overflow: TextOverflow.ellipsis,
                      maxLines: 4),
                ),
              ],
            ),
          );
        },
      );
    });
  }
}
